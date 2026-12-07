# BriefReady — Zero-Assumption Project Brief Review Assistant

**Live Web App:** https://briefready-pink-ten.vercel.app/
**GitHub Repository:** https://github.com/harshithasomashekar18/briefready

## Problem Statement
Freelancers and solo builders frequently receive informal, vague, or contradictory client messages via WhatsApp, email, or chat (e.g., *"Build a modern website quickly"*). Guessing missing scope, timelines, budgets, or revision limits leads directly to unpaid scope creep, rework, and client disputes.

## Solution: No Evidence = No Confirmation
**BriefReady** is a zero-assumption project brief audit workspace that analyzes raw client requests and enforces a strict guardrail: **no requirement is marked Confirmed unless backed by an exact verbatim substring quote from the client's message.**

### Key Features
1. **Tri-Label Scope Audit:**
   - **Confirmed Requirements:** Explicit facts backed by exact verbatim quotes from the source text.
   - **Unclear / Subjective Wording:** Flags vague adjectives (e.g., *"modern"*, *"quickly"*) or contradictory instructions (e.g., *"5-page site"* vs. *"just a home and contact page"*).
   - **Missing Decisions:** Identifies unstated project essentials (budget, target deadline, page count, content ownership, hosting/deployment, revision limits, definition of done).
2. **Side-by-Side Source Verification:** Keeps the original client message pinned beside the audit results for instant quote verification.
3. **Inline-Editable Brief & Deliverables Checklist:** Generates a structured zero-assumption draft brief where unresolved fields remain strictly labeled `"To be confirmed"` until verified.
4. **Prioritized Plain-English Client Questions:** Produces polite, jargon-free questions ranked by **High**, **Medium**, and **Low** priority.
5. **One-Click Clipboard Export & Zero-Retention Privacy:** Copy the formatted brief or clarifying questions directly to your clipboard; zero user data is stored on any server.

## Tech Stack & AI Disclosure
- **Frontend:** Next.js 16 (App Router), React, TypeScript, Tailwind CSS, Lucide Icons (`lucide-react`)
- **Backend:** Next.js Server Route Handlers (`/api/analyze`)
- **AI Engine:** Google Gemini API (`gemini-3.5-flash-lite`) via official `@google/genai` SDK with strict JSON `responseSchema` enforcement and deterministic server-side substring quote verification
- **Hosting:** Vercel

## Local Setup
1. Clone the repository:
   ```bash
   git clone https://github.com
   cd briefready
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env.local` in the root directory and add your Google Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
