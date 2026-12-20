import React from 'react';
import Image from 'next/image';
import {
  Linkedin,
  Mail,
  GraduationCap,
  Briefcase,
  Sparkles,
  Target,
  Compass,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { personalProfile } from '@/lib/portfolio-data';
import { countWords, validateAboutMeWordCount } from '@/lib/rules';
import heroPortraitImage from '@/src/assets/images/regenerated_image_1793020086810.jpg';

export const metadata = {
  title: 'About Me · VISHAL K K SAGAR MBA Portfolio',
  description: 'Professional profile, academic background, strategic consulting goals, and leadership competencies of VISHAL K K SAGAR.',
};

export default function AboutPage() {
  const profileWordCount = countWords(personalProfile.aboutMeText);
  const wordCountValidation = validateAboutMeWordCount(personalProfile.aboutMeText);

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
      {/* Editorial Header */}
      <div className="border-b border-[#E5DFD3] pb-8 space-y-2">
        <div className="flex items-center gap-2.5 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
          <GraduationCap className="w-4 h-4" />
          <span>Executive Dossier · Candidate Profile</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#14191F] tracking-tight">
          About {personalProfile.fullName}
        </h1>
        <p className="text-sm sm:text-base text-[#47505B] max-w-2xl">
          Academic foundation, analytical competencies, and management consulting trajectory.
        </p>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Sidebar: Portrait & Credentials */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-32">
          <div className="relative aspect-4/5 rounded-2xl overflow-hidden border border-[#E5DFD3] shadow-sm bg-[#F3EFE6]">
            <Image
              src={heroPortraitImage}
              alt="VISHAL K K SAGAR"
              fill
              sizes="(max-width: 768px) 100vw, 340px"
              className="object-cover object-top scale-[1.06]"
              priority
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="bg-white border border-[#E5DFD3] rounded-2xl p-6 space-y-4 shadow-xs text-xs">
            <h3 className="font-mono font-semibold text-[#A67C37] uppercase tracking-widest text-[10px] border-b border-[#E5DFD3] pb-2.5">
              Executive Snapshot
            </h3>

            <div className="space-y-3">
              <div>
                <span className="text-[#6E7782] block text-[10px] font-mono uppercase">Programme</span>
                <span className="font-semibold text-[#14191F]">{personalProfile.programme}</span>
              </div>
              <div>
                <span className="text-[#6E7782] block text-[10px] font-mono uppercase">Cohort</span>
                <span className="font-semibold text-[#14191F]">{personalProfile.batch}</span>
              </div>
              <div>
                <span className="text-[#6E7782] block text-[10px] font-mono uppercase">Active Term</span>
                <span className="font-semibold text-[#14191F]">{personalProfile.currentSemester}</span>
              </div>
              <div>
                <span className="text-[#6E7782] block text-[10px] font-mono uppercase">Focus Practice</span>
                <span className="font-semibold text-[#14191F]">Strategy &amp; Management Consulting</span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5DFD3] space-y-2.5">
              <a
                href={personalProfile.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full py-2.5 px-4 bg-[#16423C] hover:bg-[#1E564E] text-[#FAF8F4] rounded-full transition-colors font-semibold text-xs"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="w-3.5 h-3.5 text-[#D4AF6A]" />
                  <span>LinkedIn Profile</span>
                </span>
                <ExternalLink className="w-3 h-3 text-[#A8BDB8]" />
              </a>

              <a
                href={`mailto:${personalProfile.email}`}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-[#F3EFE6] hover:bg-[#E5DFD3] text-[#14191F] rounded-full transition-colors font-semibold text-xs"
              >
                <Mail className="w-3.5 h-3.5 text-[#16423C]" />
                <span>Direct Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: 150-250 Word Bio & Pillars */}
        <div className="lg:col-span-8 space-y-6">
          {/* Compliance Strip */}
          <div className="p-4 bg-white border border-[#E5DFD3] rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1E6B52] shrink-0" />
              <span className="font-semibold text-[#14191F]">
                Assignment Rubric: 150–250 Words Required
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-semibold text-[#16423C] bg-[#EBF5F0] border border-[#C6E2D6] px-2.5 py-1 rounded-full">
                {profileWordCount} words
              </span>
              {wordCountValidation.isValid && (
                <span className="text-[#1E6B52] font-semibold">Compliant</span>
              )}
            </div>
          </div>

          {/* Bio Card */}
          <div className="bg-white border border-[#E5DFD3] border-l-4 border-l-[#16423C] rounded-2xl p-7 sm:p-9 shadow-xs space-y-5">
            <div className="border-b border-[#E5DFD3] pb-4">
              <h2 className="font-serif text-2xl font-semibold text-[#14191F]">
                Professional Biography &amp; Leadership Stance
              </h2>
              <p className="text-xs font-mono text-[#6E7782] mt-1">
                Authored by {personalProfile.fullName} · SB5111 Authentic Profile Specification
              </p>
            </div>

            <div className="text-sm sm:text-base text-[#47505B] leading-relaxed space-y-4">
              {personalProfile.aboutMeText.split('\n\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* 4 Capability Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-6 bg-white border border-[#E5DFD3] rounded-2xl space-y-2.5">
              <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
                <GraduationCap className="w-4 h-4" />
                <span>Education</span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#14191F]">
                Master of Business Administration (MBA)
              </h3>
              <p className="text-xs sm:text-sm text-[#47505B] leading-relaxed">
                Batch of 2026–2028 · Semester 1 in progress. Preceded by an undergraduate degree emphasizing structured quantitative inquiry and analytical systems.
              </p>
            </div>

            <div className="p-6 bg-white border border-[#E5DFD3] rounded-2xl space-y-2.5">
              <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
                <Briefcase className="w-4 h-4" />
                <span>Professional Exposure</span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#14191F]">
                Project Coordination &amp; Analysis
              </h3>
              <p className="text-xs sm:text-sm text-[#47505B] leading-relaxed">
                Practical experience in stakeholder coordination, market research synthesis, cross-functional team moderation, and operational workflows.
              </p>
            </div>

            <div className="p-6 bg-white border border-[#E5DFD3] rounded-2xl space-y-2.5">
              <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
                <Sparkles className="w-4 h-4" />
                <span>Core Competencies</span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#14191F]">
                Strategic &amp; Communicative Skills
              </h3>
              <p className="text-xs sm:text-sm text-[#47505B] leading-relaxed">
                Barrett’s 5 Questions, financial statement analysis, market segmentation, conflict de-escalation, PREP extempore speaking, and generative AI research integration.
              </p>
            </div>

            <div className="p-6 bg-white border border-[#E5DFD3] rounded-2xl space-y-2.5">
              <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
                <Target className="w-4 h-4" />
                <span>Career Trajectory</span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#14191F]">
                Management &amp; Strategy Consulting
              </h3>
              <p className="text-xs sm:text-sm text-[#47505B] leading-relaxed">
                Aspiring to advise progressive enterprise leadership on organizational transformation, combining data-driven strategy with high-trust stakeholder communication.
              </p>
            </div>
          </div>

          {/* Living Portfolio Callout */}
          <div className="p-5 bg-[#F3EFE6] border border-[#E5DFD3] rounded-2xl text-xs text-[#47505B] flex items-start gap-3">
            <Compass className="w-4 h-4 text-[#16423C] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#14191F] block mb-0.5">
                Living Portfolio Architecture
              </span>
              This profile evolves across all four MBA semesters to capture summer internship milestones, corporate case competition outcomes, and specialized elective work.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
