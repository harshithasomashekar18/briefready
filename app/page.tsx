"use client";

import React, { useState } from "react";
import { Sparkles, MessageSquareQuote, RotateCcw, ShieldAlert } from "lucide-react";
import { BriefAnalysis } from "../types/brief";
import AuditWorkspace from "../components/AuditWorkspace";

const SAMPLE_PROMPTS = [
  {
    label: "Vague Request",
    text: "Hi! Need a modern website for my bakery business quickly. Should look clean and work well on phones. Let me know once ready!",
  },
  {
    label: "Contradictory Request",
    text: "We need a 5-page company portfolio site launched by this Friday. Keep it super simple with just a home and contact page, and our budget is flexible around $500 max.",
  },
  {
    label: "Detailed Request",
    text: "Hello, we want a 4-page marketing website (Home, Services, About, Contact) built in Next.js. We will provide all logo files and written copy by Wednesday. Target launch date is Dec 20. Budget is $1,200 fixed with up to 2 rounds of revisions included.",
  },
];

export default function BriefReadyWorkspace() {
  const [rawRequest, setRawRequest] = useState("");
  const [submittedRequest, setSubmittedRequest] = useState("");
  const [analysis, setAnalysis] = useState<BriefAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    const trimmed = rawRequest.trim();
    if (!trimmed) {
      setError("Please paste a client project request before running an audit.");
      return;
    }

    setError(null);
    setIsLoading(true);
    setSubmittedRequest(trimmed);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestText: trimmed }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || `Server error (${response.status})`);
      }

      setAnalysis(data as BriefAnalysis);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to analyze brief.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="bg-indigo-600 text-white p-2 rounded-lg">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">BriefReady</h1>
              <p className="text-xs text-slate-500">Zero-Assumption Project Brief Review Assistant</p>
            </div>
          </div>
          {analysis && (
            <button
              type="button"
              onClick={() => {
                setRawRequest("");
                setSubmittedRequest("");
                setAnalysis(null);
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
            >
              <RotateCcw className="w-4 h-4" />
              New Audit
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <label htmlFor="client-request" className="text-sm font-semibold text-slate-800">
              Paste Raw Client Request (WhatsApp, Email, Slack, or Notes)
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500">Try sample:</span>
              {SAMPLE_PROMPTS.map((sample) => (
                <button
                  key={sample.label}
                  type="button"
                  onClick={() => {
                    setRawRequest(sample.text);
                    setError(null);
                  }}
                  className="text-xs px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-medium transition"
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          <textarea
            id="client-request"
            rows={4}
            value={rawRequest}
            onChange={(e) => setRawRequest(e.target.value)}
            placeholder='Example: "Build a modern website quickly."'
            className="w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              {rawRequest.length} characters • Zero-retention session
            </span>
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={isLoading}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 transition shadow-sm"
            >
              <Sparkles className="w-4 h-4" />
              {isLoading ? "Auditing Request..." : "Run Zero-Assumption Audit"}
            </button>
          </div>

          {error && (
            <div className="mt-3 rounded-lg bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-800">
              {error}
            </div>
          )}
        </section>

        {analysis && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <aside className="lg:col-span-4 bg-white rounded-xl border border-slate-200 shadow-sm p-5 lg:sticky lg:top-24">
              <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm mb-3 pb-2 border-b border-slate-100">
                <MessageSquareQuote className="w-4 h-4 text-indigo-600" />
                Original Client Message
              </div>
              <div className="bg-slate-50 rounded-lg p-3.5 border border-slate-200 text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
                {submittedRequest}
              </div>
            </aside>

            <AuditWorkspace analysis={analysis} onUpdateAnalysis={setAnalysis} />
          </div>
        )}
      </main>
    </div>
  );
}
