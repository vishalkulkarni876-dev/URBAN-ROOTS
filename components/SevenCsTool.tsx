'use client';

import React, { useState } from 'react';
import { Check, Sparkles, AlertCircle, RefreshCw, BookOpen } from 'lucide-react';

interface Scorecard {
  clear: number;
  concise: number;
  concrete: number;
  correct: number;
  coherent: number;
  complete: number;
  courteous: number;
}

const sampleDrafts = [
  {
    title: 'Unrefined Update',
    text: 'Hey everyone, just wanted to touch base regarding the presentation thing we have going on for our group project. We really need to get our act together because the professor said it is due soon and I don’t think our slides are good enough. Please send your parts ASAP so we don’t get a bad grade.',
  },
  {
    title: 'Executive Memo',
    text: 'Good morning Team Theta, to ensure we submit our SB5111 case analysis ahead of Monday’s 5:00 PM deadline, let us align on the core deliverables. Please review the updated slide deck on our shared drive and input your respective financial data points by 2:00 PM today. Thank you for your continued dedication to this milestone.',
  },
];

export function SevenCsTool() {
  const [inputText, setInputText] = useState(sampleDrafts[0].text);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    scores: Scorecard;
    strengths: string[];
    recommendations: string[];
    summary: string;
    executiveRewrite?: string;
  } | null>(null);

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;
    setIsAnalyzing(true);

    try {
      const res = await fetch('/api/analyze-7cs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText }),
      });
      const data = await res.json();
      setAnalysisResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="bg-white border border-[#E5DFD3] rounded-2xl overflow-hidden shadow-xs">
      <div className="p-6 md:p-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E5DFD3]">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Interactive Diagnostic Instrument</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14191F] mt-1 tracking-tight">
              The 7 Cs Executive Communication Auditor
            </h3>
            <p className="text-xs text-[#6E7782] mt-1">
              Evaluate any corporate email, memo, or briefing against the 7 Cs of Business Communication.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#6E7782]">Load Sample:</span>
            {sampleDrafts.map((sample, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setInputText(sample.text);
                  setAnalysisResult(null);
                }}
                className="text-xs px-3 py-1.5 bg-[#F3EFE6] hover:bg-[#E5DFD3] text-[#14191F] font-semibold rounded-full transition-colors border border-[#E5DFD3]"
              >
                {sample.title}
              </button>
            ))}
          </div>
        </div>

        {/* Input Field */}
        <div className="mt-6 space-y-4">
          <div>
            <label htmlFor="draftText" className="block text-[11px] font-mono font-semibold text-[#16423C] uppercase tracking-widest mb-2">
              Communication Draft (Email, Memo, or Pitch)
            </label>
            <textarea
              id="draftText"
              rows={4}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full p-4 text-sm bg-[#FAF8F4] border border-[#E5DFD3] rounded-xl text-[#14191F] focus:bg-white focus:border-[#16423C] focus:ring-1 focus:ring-[#16423C] outline-none transition-all leading-relaxed"
              placeholder="Paste or compose your business communication text here..."
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono text-[#6E7782]">
              Word count: {inputText.trim().split(/\s+/).filter(Boolean).length} words
            </span>

            <button
              type="button"
              onClick={handleAnalyze}
              disabled={isAnalyzing || !inputText.trim()}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#16423C] hover:bg-[#1E564E] text-[#FAF8F4] text-xs font-semibold rounded-full shadow-xs transition-all disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#D4AF6A]" />
                  <span>Auditing Against 7 Cs...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF6A]" />
                  <span>Run 7 Cs Audit</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results */}
        {analysisResult && (
          <div className="mt-8 pt-8 border-t border-[#E5DFD3] space-y-6">
            <div>
              <h4 className="text-xs font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
                Audit Verdict &amp; Scorecard
              </h4>
              <p className="text-sm text-[#47505B] mt-1.5 leading-relaxed">
                {analysisResult.summary}
              </p>
            </div>

            {/* 7 Cs Score Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {[
                { label: 'Clear', score: analysisResult.scores?.clear || 80 },
                { label: 'Concise', score: analysisResult.scores?.concise || 75 },
                { label: 'Concrete', score: analysisResult.scores?.concrete || 70 },
                { label: 'Correct', score: analysisResult.scores?.correct || 90 },
                { label: 'Coherent', score: analysisResult.scores?.coherent || 85 },
                { label: 'Complete', score: analysisResult.scores?.complete || 80 },
                { label: 'Courteous', score: analysisResult.scores?.courteous || 85 },
              ].map((c) => (
                <div key={c.label} className="p-3.5 bg-[#FAF8F4] border border-[#E5DFD3] rounded-xl text-center">
                  <span className="block text-[10px] font-mono font-semibold text-[#6E7782] uppercase tracking-wider">
                    {c.label}
                  </span>
                  <span className={`font-serif text-2xl font-semibold mt-1 block ${c.score >= 80 ? 'text-[#16423C]' : 'text-[#A67C37]'}`}>
                    {c.score}%
                  </span>
                  <div className="w-full bg-[#E5DFD3] h-1.5 rounded-full mt-2.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        c.score >= 80 ? 'bg-[#16423C]' : 'bg-[#A67C37]'
                      }`}
                      style={{ width: `${c.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Strengths & Recommendations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 bg-[#EBF5F0]/70 border border-[#C6E2D6] rounded-xl">
                <span className="text-[11px] font-mono font-semibold text-[#16423C] uppercase tracking-widest block mb-2.5">
                  Observed Strengths
                </span>
                <ul className="space-y-2 text-xs text-[#1E4B3C]">
                  {analysisResult.strengths?.map((s, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#1E6B52] shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 bg-[#F6EFE2]/80 border border-[#E3D4B4] rounded-xl">
                <span className="text-[11px] font-mono font-semibold text-[#8A6427] uppercase tracking-widest block mb-2.5">
                  Executive Recommendations
                </span>
                <ul className="space-y-2 text-xs text-[#5E451B]">
                  {analysisResult.recommendations?.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <AlertCircle className="w-3.5 h-3.5 text-[#A67C37] shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Executive Rewrite */}
            {analysisResult.executiveRewrite && (
              <div className="p-6 bg-[#102522] text-[#FAF8F4] rounded-xl border border-[#D4AF6A]/30">
                <span className="text-[10px] font-mono font-semibold text-[#D4AF6A] uppercase tracking-widest block mb-2">
                  Executive 7-Cs Rewrite
                </span>
                <p className="font-serif italic text-base leading-relaxed text-[#FAF8F4]/95">
                  &ldquo;{analysisResult.executiveRewrite}&rdquo;
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
