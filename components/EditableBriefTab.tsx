"use client";

import React from "react";
import { FileText, ListChecks } from "lucide-react";
import { BriefAnalysis, DeliverableItem } from "../types/brief";

interface Props {
  analysis: BriefAnalysis;
  onUpdateAnalysis: (updated: BriefAnalysis) => void;
}

export default function EditableBriefTab({ analysis, onUpdateAnalysis }: Props) {
  const handleFieldChange = (field: keyof BriefAnalysis["draftBrief"], value: string) => {
    onUpdateAnalysis({
      ...analysis,
      draftBrief: { ...analysis.draftBrief, [field]: value },
    });
  };

  const handleDeliverableChange = (id: string, newTask: string) => {
    onUpdateAnalysis({
      ...analysis,
      deliverablesChecklist: analysis.deliverablesChecklist.map((item: DeliverableItem) =>
        item.id === id ? { ...item, task: newTask } : item
      ),
    });
  };

  const fields = [
    ["projectSummary", "Project Summary"],
    ["confirmedScope", "Confirmed Scope"],
    ["timeline", "Timeline & Deadlines"],
    ["budget", "Budget & Pricing"],
    ["contentOwnership", "Content & Asset Ownership"],
    ["definitionOfDone", "Definition of Done & Revision Limits"],
  ] as const;

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-900 font-semibold text-sm">
            <FileText className="w-4 h-4 text-indigo-600" />
            Editable Project Brief (Zero-Assumption Draft)
          </div>
          <span className="text-xs text-slate-500">Click any field to edit inline</span>
        </div>

        {fields.map(([key, label]) => (
          <div key={key}>
            <label className="block text-xs font-semibold text-slate-700 mb-1">{label}</label>
            <textarea
              rows={2}
              value={analysis.draftBrief[key]}
              onChange={(e) => handleFieldChange(key, e.target.value)}
              className="w-full rounded-lg border border-slate-300 p-2.5 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <div className="flex items-center gap-2 text-slate-900 font-semibold text-sm mb-3">
          <ListChecks className="w-4 h-4 text-indigo-600" />
          Deliverables Checklist
        </div>
        <div className="space-y-2.5">
          {analysis.deliverablesChecklist.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 p-2.5 rounded-lg border border-slate-200 bg-slate-50"
            >
              <span
                className={`shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                  item.status === "Confirmed"
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {item.status}
              </span>
              <input
                type="text"
                value={item.task}
                onChange={(e) => handleDeliverableChange(item.id, e.target.value)}
                className="w-full bg-white rounded border border-slate-300 px-2.5 py-1 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
