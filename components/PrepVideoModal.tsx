'use client';

import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, Video, FileText, CheckCircle2 } from 'lucide-react';
import { personalProfile } from '@/lib/portfolio-data';

type StepKey = 'P1' | 'R' | 'E' | 'P2';

const STEP_ORDER: { key: StepKey; label: string; badge: string; startSec: number; endSec: number; durationLabel: string }[] = [
  { key: 'P1', label: '1. Point (Opening Thesis)', badge: 'Point 1 · Core Stance', startSec: 0, endSec: 10, durationLabel: '0:00 – 0:10' },
  { key: 'R', label: '2. Reason (Why It Matters)', badge: 'Reason · Strategic Rationale', startSec: 10, endSec: 25, durationLabel: '0:10 – 0:25' },
  { key: 'E', label: '3. Example (Concrete Proof)', badge: 'Example · Classroom Evidence', startSec: 25, endSec: 50, durationLabel: '0:25 – 0:50' },
  { key: 'P2', label: '4. Point (Forward Commitment)', badge: 'Point 2 · Closing Call', startSec: 50, endSec: 60, durationLabel: '0:50 – 1:00' },
];

export function PrepVideoModal() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [activeStep, setActiveStep] = useState<'all' | StepKey>('all');
  const [showTranscript, setShowTranscript] = useState(true);

  const { prepVideoIntro } = personalProfile;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setElapsedSec((prev) => {
        const next = prev + 1;
        if (next >= 60) {
          setIsPlaying(false);
          setActiveStep('P2');
          return 60;
        }
        const matched = STEP_ORDER.find((s) => next >= s.startSec && next < s.endSec);
        if (matched) setActiveStep(matched.key);
        return next;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleStepSelect = (step: StepKey, startSec: number) => {
    setActiveStep(step);
    setElapsedSec(startSec);
  };

  const handleTogglePlay = () => {
    if (!isPlaying && elapsedSec >= 60) {
      setElapsedSec(0);
      setActiveStep('P1');
    } else if (!isPlaying && activeStep === 'all') {
      setActiveStep('P1');
    }
    setIsPlaying((p) => !p);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setElapsedSec(0);
    setActiveStep('all');
  };

  const formatTime = (sec: number) => `00:${sec.toString().padStart(2, '0')}`;

  const getStepText = (key: StepKey) => {
    if (key === 'P1') return prepVideoIntro.point1;
    if (key === 'R') return prepVideoIntro.reason;
    if (key === 'E') return prepVideoIntro.example;
    return prepVideoIntro.point2;
  };

  const currentStepMeta = STEP_ORDER.find((s) => s.key === activeStep);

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
              60-Second Personal Introduction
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

        {/* Briefing Player & Step Cards */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Dark Obsidian Stage */}
          <div className={`${showTranscript ? 'lg:col-span-7' : 'lg:col-span-12'} bg-[#102522] border border-[#1E443E] rounded-xl overflow-hidden relative aspect-video flex flex-col justify-between p-6 sm:p-8 text-[#FAF8F4] shadow-md`}>
            <div className="flex items-center justify-between text-xs text-[#A8BDB8]">
              <span className="flex items-center gap-2 font-medium">
                <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-[#7CD4B2] animate-pulse' : 'bg-[#D4AF6A]'}`} />
                <span>{isPlaying ? 'Delivering 60-Second Pitch' : 'PREP Executive Introduction'}</span>
              </span>
              <span className="text-[11px] font-mono text-[#D4AF6A]">
                {formatTime(elapsedSec)} / 01:00
              </span>
            </div>

            {/* Center Spoken Line */}
            <div className="my-auto py-4 text-center space-y-3">
              <div className="inline-block px-3 py-1 bg-white/8 border border-[#D4AF6A]/30 rounded-full text-[10px] font-mono uppercase tracking-widest text-[#D4AF6A]">
                {activeStep === 'all' ? 'Full PREP Walkthrough' : currentStepMeta?.badge}
              </div>
              <p className="font-serif italic text-lg sm:text-xl md:text-2xl font-normal leading-relaxed max-w-xl mx-auto text-[#FAF8F4]">
                &ldquo;{activeStep === 'all' ? prepVideoIntro.point1 : getStepText(activeStep)}&rdquo;
              </p>
              <p className="text-[11px] font-mono tracking-wider uppercase text-[#A8BDB8]">
                {personalProfile.fullName} · Semester 1 MBA Candidate
              </p>
            </div>

            {/* Progress Bar + Controls */}
            <div className="space-y-3">
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#D4AF6A] transition-all duration-300"
                  style={{ width: `${(elapsedSec / 60) * 100}%` }}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#D4AF6A] hover:bg-[#c39b54] text-[#102522] text-xs font-bold rounded-full transition-colors"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? 'Pause' : elapsedSec > 0 && elapsedSec < 60 ? 'Resume' : 'Play Walkthrough'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="p-1.5 text-[#A8BDB8] hover:text-white transition-colors rounded-full hover:bg-white/10"
                    title="Reset Walkthrough"
                    aria-label="Reset Walkthrough"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-mono text-[#A8BDB8]">
                  <Volume2 className="w-3.5 h-3.5 text-[#D4AF6A]" />
                  <span className="hidden sm:inline">Executive Cadence · 135 WPM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Transcript Steps */}
          {showTranscript && (
            <div className="lg:col-span-5 space-y-2.5">
              <div className="text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest mb-3">
                PREP Rhetorical Sequence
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
                      <span className="text-xs font-bold text-[#14191F]">{step.label}</span>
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
          <span className="font-mono font-semibold text-[#16423C]">Total Duration: 60 Seconds</span>
        </div>
      </div>
    </div>
  );
}
