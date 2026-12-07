"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";
import { BriefAnalysis } from "../types/brief";
import ScopeAuditTab from "./ScopeAuditTab";
import EditableBriefTab from "./EditableBriefTab";
import ClientQuestionsTab from "./ClientQuestionsTab";

interface Props {
  analysis: BriefAnalysis;
  onUpdateAnalysis: (updated: BriefAnalysis) => void;
}

export default function AuditWorkspace({ analysis, onUpdateAnalysis }: Props) {
  const [activeTab, setActiveTab] = useState<"audit" | "brief" | "questions">("audit");
  const [copiedType, setCopiedType] = useState<"brief" | "questions" | null>(null);

  const copyBriefToClipboard = async () => {
    const { draftBrief, deliverablesChecklist } = analysis;
    const checklistText = deliverablesChecklist
      .map((d) => `- [${d.status}] ${d.task}`)
      .join("\n");

    const formatted = `PROJECT BRIEF (AUDITED BY BRIEFREADY)
========================================
Project Summary: ${draftBrief.projectSummary}
Confirmed Scope: ${draftBrief.confirmedScope}
Timeline: ${draftBrief.timeline}
Budget: ${draftBrief.budget}
Content Ownership: ${draftBrief.contentOwnership}
Definition of Done: ${draftBrief.definitionOfDone}

DELIVERABLES CHECKLIST
----------------------------------------
${checklistText}`;

    await navigator.clipboard.writeText(formatted);
    setCopiedType("brief");
    setTimeout(() => setCopiedType(null), 2000);
  };

  const copyQuestionsToClipboard = async () => {
    const formatted = `CLARIFYING QUESTIONS FOR CLIENT
========================================
${analysis.clientQuestions
  .map((q, idx) => `${idx + 1}. [${q.priority} Priority] ${q.question}`)
  .join("\n")}`;

    await navigator.clipboard.writeText(formatted);
    setCopiedType("questions");
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <section className="lg:col-span-8 space-y-4">
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("audit")}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === "audit" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            1. Scope Audit ({analysis.confirmed.length}/{analysis.unclear.length}/{analysis.missing.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("brief")}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === "brief" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            2. Editable Brief & Checklist
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("questions")}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === "questions" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            3. Client Questions ({analysis.clientQuestions.length})
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={copyBriefToClipboard}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition"
          >
            {copiedType === "brief" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedType === "brief" ? "Brief Copied!" : "Copy Brief"}
          </button>
          <button
            type="button"
            onClick={copyQuestionsToClipboard}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-medium text-white transition"
          >
            {copiedType === "questions" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedType === "questions" ? "Questions Copied!" : "Copy Questions"}
          </button>
        </div>
      </div>

      {activeTab === "audit" && <ScopeAuditTab analysis={analysis} />}
      {activeTab === "brief" && <EditableBriefTab analysis={analysis} onUpdateAnalysis={onUpdateAnalysis} />}
      {activeTab === "questions" && <ClientQuestionsTab analysis={analysis} onUpdateAnalysis={onUpdateAnalysis} />}
    </section>
  );
}
