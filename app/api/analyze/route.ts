import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { BriefAnalysis } from "../../../types/brief";

const briefAnalysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    confirmed: {
      type: Type.ARRAY,
      description:
        "ONLY requirements explicitly stated in the client's message with an exact verbatim substring quote.",
      items: {
        type: Type.OBJECT,
        properties: {
          requirement: { type: Type.STRING },
          category: {
            type: Type.STRING,
            enum: [
              "Deliverable",
              "Feature",
              "Timeline",
              "Budget",
              "Responsibility",
              "Constraint",
            ],
          },
          exactQuote: {
            type: Type.STRING,
            description: "Exact verbatim substring copied from the client's message.",
          },
        },
        required: ["requirement", "category", "exactQuote"],
      },
    },
    unclear: {
      type: Type.ARRAY,
      description:
        "Vague, subjective, or contradictory words/phrases present in the message that need clarification.",
      items: {
        type: Type.OBJECT,
        properties: {
          termOrPhrase: { type: Type.STRING },
          exactQuote: {
            type: Type.STRING,
            description: "Exact verbatim substring copied from the client's message.",
          },
          whyUnclear: { type: Type.STRING },
          clarificationNeeded: { type: Type.STRING },
        },
        required: ["termOrPhrase", "exactQuote", "whyUnclear", "clarificationNeeded"],
      },
    },
    missing: {
      type: Type.ARRAY,
      description:
        "Essential project decisions completely absent from the message (e.g., budget, exact deadline, page count, content ownership, revision limits, definition of done).",
      items: {
        type: Type.OBJECT,
        properties: {
          topic: { type: Type.STRING },
          whyImportant: { type: Type.STRING },
        },
        required: ["topic", "whyImportant"],
      },
    },
    draftBrief: {
      type: Type.OBJECT,
      properties: {
        projectSummary: { type: Type.STRING },
        confirmedScope: { type: Type.STRING },
        timeline: {
          type: Type.STRING,
          description: "Write 'To be confirmed' if no concrete date or duration is given.",
        },
        budget: {
          type: Type.STRING,
          description: "Write 'To be confirmed' if no concrete budget is given.",
        },
        contentOwnership: {
          type: Type.STRING,
          description: "Write 'To be confirmed' if not explicitly stated.",
        },
        definitionOfDone: {
          type: Type.STRING,
          description: "Write 'To be confirmed' if not explicitly stated.",
        },
      },
      required: [
        "projectSummary",
        "confirmedScope",
        "timeline",
        "budget",
        "contentOwnership",
        "definitionOfDone",
      ],
    },
    deliverablesChecklist: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          task: { type: Type.STRING },
          status: {
            type: Type.STRING,
            enum: ["Confirmed", "To be confirmed"],
          },
          exactQuote: { type: Type.STRING },
        },
        required: ["id", "task", "status"],
      },
    },
    clientQuestions: {
      type: Type.ARRAY,
      description: "Prioritized plain-English clarifying questions ordered from High to Low priority.",
      items: {
        type: Type.OBJECT,
        properties: {
          priority: {
            type: Type.STRING,
            enum: ["High", "Medium", "Low"],
          },
          question: { type: Type.STRING },
          relatedTo: { type: Type.STRING },
        },
        required: ["priority", "question", "relatedTo"],
      },
    },
  },
  required: [
    "confirmed",
    "unclear",
    "missing",
    "draftBrief",
    "deliverablesChecklist",
    "clientQuestions",
  ],
};

const SYSTEM_INSTRUCTION = `You are BriefReady, a strict Zero-Assumption Project Brief Review Assistant for freelancers.

CORE PRINCIPLE: NO EVIDENCE = NO CONFIRMATION.
1. NEVER invent, infer, guess, or assume unstated requirements, deliverables, timelines, budgets, tech stacks, or revision counts.
2. CONFIRMED items: Include ONLY facts explicitly stated in the client message. Every Confirmed item MUST include an "exactQuote" copied word-for-word from the input text. If nothing is explicitly confirmed, return an empty array [].
3. UNCLEAR items: Flag subjective adjectives (e.g., "modern", "clean", "fast", "quickly", "simple", "ASAP") or contradictory instructions (e.g., "5-page site" vs "just a home and contact page") with an exact verbatim quote and why it is ambiguous.
4. MISSING items: Identify standard project decisions completely absent from the message (such as specific deadline, budget, exact page/screen count, content/copy/asset ownership, revision limits, hosting/deployment, or definition of done). Do NOT attach quotes to Missing items.
5. DRAFT BRIEF & CHECKLIST: Fill unresolved fields strictly with "To be confirmed" (plus brief context if vague). Every deliverable status must be either "Confirmed" (only if explicitly requested) or "To be confirmed".
6. CLIENT QUESTIONS: Write polite, jargon-free, actionable questions ordered by High -> Medium -> Low priority so a freelancer can copy and send them directly to the client.`;

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Server configuration error: GEMINI_API_KEY is missing in .env.local." },
        { status: 500 }
      );
    }

    const body = await req.json().catch(() => null);
    const requestText = typeof body?.requestText === "string" ? body.requestText.trim() : "";

    if (!requestText) {
      return NextResponse.json(
        { error: "Please paste a client project request before running an audit." },
        { status: 400 }
      );
    }

    if (requestText.length > 15000) {
      return NextResponse.json(
        { error: "Client request is too long (maximum 15,000 characters)." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Audit the following raw client project request under strict zero-assumption rules:\n\n"""\n${requestText}\n"""`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: briefAnalysisSchema,
        temperature: 0.1,
      },
    });

    const rawJson = response.text;
    if (!rawJson) {
      return NextResponse.json(
        { error: "AI returned an empty response. Please try again." },
        { status: 502 }
      );
    }

    const parsed: BriefAnalysis = JSON.parse(rawJson);

    // Deterministic guardrail: verify every Confirmed exactQuote exists in the source text
    const normalizedSource = requestText.toLowerCase();
    parsed.confirmed = parsed.confirmed.filter(
      (item) =>
        item.exactQuote &&
        normalizedSource.includes(item.exactQuote.trim().toLowerCase())
    );

    return NextResponse.json(parsed, { status: 200 });
  } catch (error: unknown) {
    console.error("BriefReady /api/analyze error:", error);
    const message =
      error instanceof Error ? error.message : "Unexpected error analyzing client request.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
