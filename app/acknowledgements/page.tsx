import React from 'react';
import Link from 'next/link';
import { Heart, ArrowRight, CheckCircle2, GraduationCap } from 'lucide-react';
import { acknowledgementData, personalProfile } from '@/lib/portfolio-data';

export const metadata = {
  title: 'Acknowledgements · VISHAL K K SAGAR MBA Portfolio',
  description: 'Sincere note of gratitude to the Professor of Business Communication for guiding the creation of this MBA portfolio.',
};

export default function AcknowledgementsPage() {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12">
      {/* Header */}
      <div className="border-b border-[#E5DFD3] pb-8 space-y-2">
        <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
          <Heart className="w-4 h-4" />
          <span>Professional Courtesy · Gratitude</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#14191F] tracking-tight">
          Acknowledgements
        </h1>
        <p className="text-sm sm:text-base text-[#47505B] max-w-2xl leading-relaxed">
          A sincere expression of appreciation to the faculty mentorship that inspired this digital portfolio.
        </p>
      </div>

      {/* Main Tribute Letter Card */}
      <div className="bg-white border border-[#E5DFD3] rounded-3xl p-8 sm:p-12 shadow-xs space-y-8 relative overflow-hidden">
        <div className="absolute -top-14 -right-14 w-52 h-52 rounded-full bg-[#F6EFE2] pointer-events-none" />

        <div className="relative flex items-center gap-3 text-[11px] font-mono font-semibold text-[#16423C]">
          <GraduationCap className="w-5 h-5 text-[#A67C37]" />
          <span className="uppercase tracking-widest">
            To the {acknowledgementData.professorTitle} · Course: {acknowledgementData.courseCode}
          </span>
        </div>

        <blockquote className="relative font-serif text-xl sm:text-2xl md:text-[26px] text-[#14191F] leading-relaxed italic border-l-4 border-[#A67C37] pl-6 py-2">
          &ldquo;{acknowledgementData.note}&rdquo;
        </blockquote>

        <div className="border-t border-[#E5DFD3] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <div>
            <span className="font-serif font-semibold text-[#14191F] block text-lg">
              {personalProfile.fullName}
            </span>
            <span className="text-[#6E7782] font-mono">
              {personalProfile.programme} · {personalProfile.batch} · Semester 1
            </span>
          </div>

          <div className="inline-flex items-center gap-2 text-[#16423C] bg-[#EBF5F0] px-3.5 py-1.5 rounded-full border border-[#C6E2D6] self-start sm:self-auto">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#1E6B52]" />
            <span className="font-semibold">Assignment 3 Compliant</span>
          </div>
        </div>
      </div>

      {/* Pedagogical Context */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-6 bg-white border border-[#E5DFD3] rounded-2xl space-y-2.5">
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest block">
            Pedagogical Intent
          </span>
          <h3 className="font-serif text-xl font-semibold text-[#14191F]">
            Online Ethos &amp; Executive Gravitas
          </h3>
          <p className="text-xs sm:text-sm text-[#47505B] leading-relaxed">
            As taught in Module 1, a leader’s digital footprint is often their first introduction to stakeholders. Building this platform instilled the discipline of curating one’s own credentials with clarity and restraint.
          </p>
        </div>

        <div className="p-6 bg-white border border-[#E5DFD3] rounded-2xl space-y-2.5">
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest block">
            Four-Semester Continuity
          </span>
          <h3 className="font-serif text-xl font-semibold text-[#14191F]">
            A Portfolio Built to Evolve
          </h3>
          <p className="text-xs sm:text-sm text-[#47505B] leading-relaxed">
            Designed for longevity across 2026–2028: summer internship projects, capstone research, and strategy competition milestones will grow seamlessly on this foundation.
          </p>
        </div>
      </div>

      {/* Bottom Links */}
      <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DFD3]">
        <Link
          href="/business-communication"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16423C] hover:text-[#A67C37]"
        >
          <span>Explore SB5111 Coursework</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#47505B] hover:text-[#14191F]"
        >
          <span>Correspondence &amp; Contact</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
