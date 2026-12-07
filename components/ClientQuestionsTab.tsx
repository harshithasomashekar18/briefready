"use client";

import React from "react";
import { BriefAnalysis } from "../types/brief";

interface Props {
  analysis: BriefAnalysis;
  onUpdateAnalysis: (updated: BriefAnalysis) => void;
}

export default function ClientQuestionsTab({ analysis, onUpdateAnalysis }: Props) {
  const handleQuestionChange = (index: number, newQuestion: string) => {
    const updated = [...analysis.clientQuestions];
    updated[index] = { ...updated[index], question: newQuestion };
    onUpdateAnalysis({ ...analysis, clientQuestions: updated });
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm font-semibold text-slate-900">
          Prioritized Plain-English Questions for Client
        </div>
        <span className="text-xs text-slate-500">Edit any question before copying</span>
      </div>
      <div className="space-y-3">
        {analysis.clientQuestions.map((q, idx) => (
          <div key={idx} className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span
                className={`font-semibold px-2 py-0.5 rounded ${
                  q.priority === "High"
                    ? "bg-rose-100 text-rose-800"
                    : q.priority === "Medium"
                    ? "bg-amber-100 text-amber-800"
                    : "bg-slate-200 text-slate-700"
                }`}
              >
                {q.priority} Priority
              </span>
              <span className="text-slate-500">Addresses: {q.relatedTo}</span>
            </div>
            <textarea
              rows={2}
              value={q.question}
              onChange={(e) => handleQuestionChange(idx, e.target.value)}
              className="w-full rounded border border-slate-300 bg-white p-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
