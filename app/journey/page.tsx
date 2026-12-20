'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { semestersData } from '@/lib/portfolio-data';

export default function MBAJourneyPage() {
  const [activeTab, setActiveTab] = useState<number>(1);
  const activeSemester = semestersData.find((s) => s.semesterNumber === activeTab) || semestersData[0];

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <div className="border-b border-[#E5DFD3] pb-8 space-y-2">
        <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
          <Layers className="w-4 h-4" />
          <span>Curriculum Roadmap · 2026–2028</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#14191F] tracking-tight">
          My MBA Journey: Semesters 1–4
        </h1>
        <p className="text-sm sm:text-base text-[#47505B] max-w-3xl leading-relaxed">
          Complete four-semester academic architecture. Semester 1 is actively documented with skills and personal reflections, while Semesters 2–4 remain structured as upcoming milestones.
        </p>
      </div>

      {/* Semester Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 p-1.5 bg-[#F3EFE6] border border-[#E5DFD3] rounded-2xl">
        {semestersData.map((sem) => {
          const isActive = activeTab === sem.semesterNumber;
          return (
            <button
              key={sem.semesterNumber}
              type="button"
              onClick={() => setActiveTab(sem.semesterNumber)}
              className={`py-3.5 px-4 rounded-xl text-xs font-semibold transition-all text-left flex items-center justify-between gap-2 ${
                isActive
                  ? 'bg-[#102522] text-[#FAF8F4] shadow-sm'
                  : 'text-[#47505B] hover:text-[#14191F] hover:bg-white/70'
              }`}
            >
              <div>
                <span className="flex items-center gap-2 font-serif text-base">
                  <span>Semester {sem.semesterNumber}</span>
                  {sem.isCurrent && (
                    <span className="w-2 h-2 rounded-full bg-[#7CD4B2] animate-pulse" />
                  )}
                </span>
                <span className={`text-[10px] font-mono uppercase tracking-wider block mt-0.5 ${isActive ? 'text-[#D4AF6A]' : 'text-[#6E7782]'}`}>
                  {sem.isCurrent ? 'Active Term' : 'Coming Soon'}
                </span>
              </div>
              <span className={`font-mono text-xs ${isActive ? 'text-[#A8BDB8]' : 'text-[#6E7782]'}`}>
                {sem.courses.length} Courses
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Semester Summary Banner */}
      <div className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#6E7782]">
            <Calendar className="w-3.5 h-3.5 text-[#A67C37]" />
            <span>{activeSemester.period}</span>
            <span aria-hidden="true">·</span>
            <span>{activeSemester.courses.length} Prescribed Courses</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14191F] mt-1.5">
            {activeSemester.title}
          </h2>
        </div>

        <div>
          {activeSemester.isCurrent ? (
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#EBF5F0] text-[#16423C] border border-[#C6E2D6] text-xs font-semibold rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#1E6B52]" />
              <span>Current In-Progress Term</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#F3EFE6] text-[#5E451B] border border-[#E3D4B4] text-xs font-semibold rounded-full">
              <Clock className="w-3.5 h-3.5 text-[#A67C37]" />
              <span>Upcoming Term · Coming Soon</span>
            </span>
          )}
        </div>
      </div>

      {/* Courses Ledger */}
      <div className="space-y-5">
        {activeSemester.courses.map((course) => {
          const isBC = course.code === 'SB5111';

          return (
            <div
              key={course.code}
              className={`bg-white border rounded-2xl p-6 sm:p-8 shadow-xs transition-all ${
                isBC
                  ? 'border-[#A67C37] ring-1 ring-[#A67C37]/25 hover:shadow-md'
                  : 'border-[#E5DFD3] hover:border-[#D3CBB9]'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#16423C] bg-[#EBF5F0] border border-[#C6E2D6] px-2.5 py-0.5 rounded-full">
                      {course.code}
                    </span>
                    <span className="text-[#6E7782] font-mono">{course.credits} Credits</span>
                    {isBC && (
                      <span className="text-[11px] font-mono font-semibold text-[#8A6427] bg-[#F6EFE2] border border-[#E3D4B4] px-2.5 py-0.5 rounded-full">
                        Assignment 3 Focal Course (30%)
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#14191F]">
                    {course.title}
                  </h3>

                  {course.description && (
                    <p className="text-xs sm:text-sm text-[#47505B] leading-relaxed max-w-3xl">
                      {course.description}
                    </p>
                  )}
                </div>

                <div className="shrink-0">
                  {course.status === 'Coming Soon' ? (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#F3EFE6] text-[#6E7782] border border-[#E5DFD3] text-xs font-medium rounded-full">
                      <Clock className="w-3.5 h-3.5 text-[#A67C37]" />
                      <span>Coming soon</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#EBF5F0] text-[#16423C] border border-[#C6E2D6] text-xs font-semibold rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1E6B52]" />
                      <span>{course.status}</span>
                    </span>
                  )}
                </div>
              </div>

              {activeSemester.isCurrent && (
                <div className="mt-6 pt-5 border-t border-[#E5DFD3] space-y-4">
                  {course.skillsLearned && course.skillsLearned.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[#6E7782] block">
                        Skills &amp; Frameworks Mastered
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {course.skillsLearned.map((skill, i) => (
                          <span
                            key={i}
                            className="bg-[#FAF8F4] border border-[#E5DFD3] px-3 py-1 rounded-full text-xs font-medium text-[#14191F]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {course.reflection && (
                    <div className="bg-[#FAF8F4] border border-[#E5DFD3] border-l-2 border-l-[#A67C37] rounded-xl p-4 text-xs text-[#47505B] space-y-1">
                      <span className="font-mono font-semibold text-[#A67C37] block uppercase tracking-widest text-[10px]">
                        Personal Learning Reflection
                      </span>
                      <p className="italic leading-relaxed text-[#14191F]">
                        &ldquo;{course.reflection}&rdquo;
                      </p>
                    </div>
                  )}

                  {isBC && (
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[#6E7782]">
                        Explore all 5 modules, submitted assignments, classroom activities, and power words:
                      </span>
                      <Link
                        href="/business-communication"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#16423C] hover:bg-[#1E564E] text-[#FAF8F4] text-xs font-semibold rounded-full transition-colors"
                      >
                        <span>Open SB5111 Dossier</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#D4AF6A]" />
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {!activeSemester.isCurrent && (
                <div className="mt-4 pt-3 border-t border-[#E5DFD3]/70 text-xs text-[#6E7782] flex flex-wrap items-center justify-between gap-2">
                  <span>
                    Syllabus outlined. Deliverables, artefacts, and reflections will be published in {activeSemester.period}.
                  </span>
                  <span className="font-mono text-[11px] text-[#A67C37]">Scheduled</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
