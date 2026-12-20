'use client';

import React, { useState, useRef } from 'react';
import { Video, FileText, CheckCircle2, Play } from 'lucide-react';
import { personalProfile } from '@/lib/portfolio-data';

type StepKey = 'P1' | 'R' | 'E' | 'P2';

const STEP_ORDER: { key: StepKey; label: string; startSec: number; endSec: number; durationLabel: string }[] = [
  { key: 'P1', label: '1. Point (Opening Thesis)', startSec: 0, endSec: 10, durationLabel: '0:00 – 0:10' },
  { key: 'R', label: '2. Reason (Why It Matters)', startSec: 10, endSec: 25, durationLabel: '0:10 – 0:25' },
  { key: 'E', label: '3. Example (Concrete Proof)', startSec: 25, endSec: 50, durationLabel: '0:25 – 0:50' },
  { key: 'P2', label: '4. Point (Forward Commitment)', startSec: 50, endSec: 60, durationLabel: '0:50 – 1:00' },
];

export function PrepVideoModal() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeStep, setActiveStep] = useState<'all' | StepKey>('P1');
  const [showTranscript, setShowTranscript] = useState(true);

  const { prepVideoIntro } = personalProfile;

  const handleStepSelect = (step: StepKey, startSec: number) => {
    setActiveStep(step);
    const video = videoRef.current;
    if (video) {
      video.currentTime = startSec;
      video.play().catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const t = video.currentTime;
    const matched = STEP_ORDER.find((s) => t >= s.startSec && t < s.endSec);
    if (matched) {
      setActiveStep(matched.key);
    } else if (t >= 50) {
      setActiveStep('P2');
    }
  };

  const getStepText = (key: StepKey) => {
    if (key === 'P1') return prepVideoIntro.point1;
    if (key === 'R') return prepVideoIntro.reason;
    if (key === 'E') return prepVideoIntro.example;
    return prepVideoIntro.point2;
  };

  return (
    <div className="bg-white border border-[#E5DFD3] rounded-2xl overflow-hidden shadow-xs">
      <div className="p-6 md:p-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5DFD3]">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
              <Video className="w-3.5 h-3.5" />
              <span>Executive Briefing Studio · PREP Framework</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14191F] mt-1 tracking-tight">
              Personal Introduction Video
            </h3>
            <p className="text-xs text-[#6E7782] mt-1">
              Structured extempore cadence: Point · Reason · Example · Point (Module 1 Baseline)
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowTranscript(!showTranscript)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#14191F] bg-[#F3EFE6] hover:bg-[#E5DFD3] rounded-full transition-colors self-start sm:self-auto"
          >
            <FileText className="w-3.5 h-3.5 text-[#16423C]" />
            <span>{showTranscript ? 'Hide Transcript Breakdown' : 'Show Transcript Breakdown'}</span>
          </button>
        </div>

        {/* Video Player & Step Cards */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Video Frame */}
          <div className={`${showTranscript ? 'lg:col-span-7' : 'lg:col-span-12'} bg-[#102522] border border-[#1E443E] rounded-xl overflow-hidden shadow-md`}>
            <div className="flex items-center justify-between px-4 py-2.5 text-[11px] font-mono text-[#A8BDB8] border-b border-white/10">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D4AF6A]" />
                <span>{personalProfile.fullName} · PREP Introduction</span>
              </span>
              <span className="text-[#D4AF6A]">HD · MP4</span>
            </div>
            <video
              ref={videoRef}
              src={prepVideoIntro.videoUrl}
              controls
              playsInline
              preload="metadata"
              onTimeUpdate={handleTimeUpdate}
              className="w-full aspect-video bg-black object-contain"
            >
              Your browser does not support the HTML5 video tag.
            </video>
          </div>

          {/* Interactive Transcript Steps */}
          {showTranscript && (
            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest mb-3">
                <span>PREP Rhetorical Sequence</span>
                <span className="text-[#6E7782] normal-case font-normal">Click to jump</span>
              </div>

              {STEP_ORDER.map((step) => {
                const isSelected = activeStep === step.key;
                return (
                  <button
                    key={step.key}
                    type="button"
                    onClick={() => handleStepSelect(step.key, step.startSec)}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      isSelected
                        ? 'border-[#A67C37] bg-[#F6EFE2]/65 shadow-xs'
                        : 'border-[#E5DFD3] bg-[#FAF8F4]/60 hover:bg-white hover:border-[#D3CBB9]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#14191F] flex items-center gap-1.5">
                        <Play className="w-3 h-3 text-[#A67C37]" />
                        <span>{step.label}</span>
                      </span>
                      <span className="text-[10px] font-mono text-[#6E7782] shrink-0">{step.durationLabel}</span>
                    </div>
                    <p className="text-xs text-[#47505B] mt-1.5 line-clamp-2 leading-relaxed">
                      {getStepText(step.key)}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Rule */}
        <div className="mt-8 pt-5 border-t border-[#E5DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#6E7782]">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#1E6B52] shrink-0" />
            <span>Aligned with SB5111 Module 1 standards: zero verbal fillers, deliberate pauses, concrete proof.</span>
          </div>
          <span className="font-mono font-semibold text-[#16423C]">PREP Framework</span>
        </div>
      </div>
    </div>
  );
}
