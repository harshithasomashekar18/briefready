"use client";

import React from "react";
import { CheckCircle2, AlertTriangle, HelpCircle } from "lucide-react";
import { BriefAnalysis } from "../types/brief";

export default function ScopeAuditTab({ analysis }: { analysis: BriefAnalysis }) {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-emerald-200 shadow-sm p-5">
        <div className="flex items-center gap-2 text-emerald-800 font-semibold text-sm mb-3">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Confirmed Requirements ({analysis.confirmed.length})
        </div>
        {analysis.confirmed.length === 0 ? (
          <p className="text-xs text-slate-500">
            No explicit requirements were confirmed in the client message.
          </p>
        ) : (
          <div className="space-y-2.5">
            {analysis.confirmed.map((item, i) => (
              <div key={i} className="rounded-lg bg-emerald-50/70 border border-emerald-200 p-3">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-sm font-medium text-slate-900">{item.requirement}</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                    {item.category}
                  </span>
                </div>
                <p className="text-xs text-emerald-900">
                  <span className="font-semibold">Exact quote:</span> &ldquo;{item.exactQuote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl border border-amber-200 shadow-sm p-5">
        <div className="flex items-center gap-2 text-amber-800 font-semibold text-sm mb-3">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          Unclear / Subjective Wording ({analysis.unclear.length})
        </div>
        {analysis.unclear.length === 0 ? (
          <p className="text-xs text-slate-500">No ambiguous or contradictory phrasing detected.</p>
        ) : (
          <div className="space-y-2.5">
            {analysis.unclear.map((item, i) => (
              <div key={i} className="rounded-lg bg-amber-50/70 border border-amber-200 p-3">
                <div className="text-sm font-semibold text-slate-900 mb-1">
                  Flagged phrase: &ldquo;{item.termOrPhrase}&rdquo;
                </div>
                <p className="text-xs text-amber-900 mb-1">
                  <span className="font-semibold">Exact quote:</span> &ldquo;{item.exactQuote}&rdquo;
                </p>
                <p className="text-xs text-slate-700">
                  <span className="font-semibold">Why unclear:</span> {item.whyUnclear}
                </p>
                <p className="text-xs text-slate-700 mt-0.5">
                  <span className="font-semibold">Needs clarification:</span> {item.clarificationNeeded}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl border border-rose-200 shadow-sm p-5">
        <div className="flex items-center gap-2 text-rose-800 font-semibold text-sm mb-3">
          <HelpCircle className="w-4 h-4 text-rose-600" />
          Missing Decisions ({analysis.missing.length})
        </div>
        {analysis.missing.length === 0 ? (
          <p className="text-xs text-slate-500">All key project decisions were addressed.</p>
        ) : (
          <div className="space-y-2.5">
            {analysis.missing.map((item, i) => (
              <div key={i} className="rounded-lg bg-rose-50/70 border border-rose-200 p-3">
                <div className="text-sm font-semibold text-slate-900">{item.topic}</div>
                <p className="text-xs text-slate-700 mt-0.5">{item.whyImportant}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
