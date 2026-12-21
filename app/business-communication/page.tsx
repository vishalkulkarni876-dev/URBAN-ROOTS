import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckCircle2,
  FileText,
  Download,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  BookOpen,
  Award,
  Globe,
  Linkedin,
  Instagram,
  Video,
} from 'lucide-react';
import {
  personalProfile,
  courseOverviewSB5111,
  assignmentsSB5111,
  artefactsData,
  classroomActivitiesData,
  keyLearningsData,
  powerWordsData,
} from '@/lib/portfolio-data';
import { SevenCsTool } from '@/components/SevenCsTool';

export const metadata = {
  title: 'Business Communication (SB5111) · VISHAL K K SAGAR MBA Portfolio',
  description:
    'Comprehensive SB5111 coursework portfolio: course overview, 5 core modules, outcomes, assessment, references, assignments, artefacts, classroom activities, key learnings, and Urban Roots project.',
};

const learningOutcomes = [
  'Analyse communication challenges in managerial and organisational settings using Barrett’s stakeholder lens.',
  'Design audience-centric communication strategies for executives, recruiters, peers, and cross-functional teams.',
  'Demonstrate persuasive oral and written communication through Aristotle’s Ethos, Pathos, Logos, and the 7 Cs.',
  'Conduct difficult conversations, negotiations, and conflict de-escalation constructively.',
  'Deliver executive presentations, impromptu briefings (PREP), and digital narratives with gravitas and impact.',
];

const referenceBooks = [
  'Barrett, D. J. (2014). Leadership Communication (4th ed.). McGraw-Hill.',
  'Bovée, C. L., & Thill, J. V. (2023). Business Communication Today (16th ed.). Pearson.',
  'Stone, D., Patton, B., & Heen, S. (2023). Difficult Conversations: How to Discuss What Matters Most (3rd ed.).',
  'Fisher, R., Ury, W., & Patton, B. (2011). Getting to Yes: Negotiating Agreement Without Giving In (3rd ed.).',
  'Hewlett, S. A. (2014). Executive Presence: The Missing Link Between Merit and Success. HarperBusiness.',
];

const onlineResources = [
  { label: 'Harvard Business Review', url: 'https://hbr.org/' },
  { label: 'TED Talks', url: 'https://www.ted.com/talks' },
  { label: 'Toastmasters', url: 'https://www.toastmasters.org/' },
  { label: 'Purdue OWL', url: 'https://owl.purdue.edu/' },
];

export default function BusinessCommunicationPage() {
  return (
    <div className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
      {/* Back to Home */}
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#16423C] hover:text-[#A67C37] uppercase tracking-wider transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Flagship Monograph Header */}
      <div className="bg-[#102522] text-[#FAF8F4] rounded-3xl p-8 sm:p-10 md:p-12 border border-[#D4AF6A]/25 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-white/12">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono uppercase tracking-widest">
              <span className="bg-white/10 border border-[#D4AF6A]/40 px-3 py-0.5 rounded-full text-[#D4AF6A] font-semibold">
                {courseOverviewSB5111.courseCode}
              </span>
              <span className="text-[#A8BDB8]">·</span>
              <span className="text-[#C7D5D1]">{courseOverviewSB5111.term}</span>
              <span className="text-[#A8BDB8]">·</span>
              <span className="text-[#7CD4B2] font-semibold">{courseOverviewSB5111.evaluationWeight}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#FAF8F4] tracking-tight">
              {courseOverviewSB5111.title} ({courseOverviewSB5111.courseCode})
            </h1>
            <p className="text-sm sm:text-base text-[#C7D5D1] max-w-2xl leading-relaxed">
              The flagship communications monograph for Semester 1 MBA—documenting executive presence,
              stakeholder empathy, Aristotle’s rhetorical triangle, conflict navigation, and responsible AI fluency.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-2.5">
            <a
              href="#assignments"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#D4AF6A] hover:bg-[#c39b54] text-[#102522] text-xs font-bold rounded-full transition-colors shadow-sm"
            >
              <span>Jump to Assignments</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/assets/aistudio/Assignment3_Build_Your_Own_Website.docx_2897e707.pdf"
              target="_blank"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/18 border border-white/15 text-[#FAF8F4] text-xs font-semibold rounded-full transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#D4AF6A]" />
              <span>Assignment 3 Brief (PDF)</span>
            </Link>
          </div>
        </div>

        {/* Barrett's 5 Questions Diagnostic Strip */}
        <div className="mt-7">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[#D4AF6A] block mb-3">
            Barrett’s 5 Foundational Audience Questions
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
            {[
              { q: 'Q1', title: 'Who are they?', sub: 'Recruiters, faculty, peers' },
              { q: 'Q2', title: 'What do they know?', sub: 'Baseline context & expertise' },
              { q: 'Q3', title: 'What do they need?', sub: 'Concrete decision inputs' },
              { q: 'Q4', title: 'How will they react?', sub: 'Anticipate resistance & bias' },
              { q: 'Q5', title: 'What should they do?', sub: 'Decisive next-step action' },
            ].map((item) => (
              <div key={item.q} className="p-3.5 bg-[#17332F] border border-white/10 rounded-xl">
                <span className="text-[#D4AF6A] font-mono block text-[10px] mb-0.5">{item.q}</span>
                <span className="font-semibold text-[#FAF8F4] block">{item.title}</span>
                <p className="text-[11px] text-[#A8BDB8] mt-0.5">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Section Anchor Pills */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-2 text-[11px] font-mono">
          <span className="text-[#A8BDB8] mr-1">Jump to:</span>
          {[
            { label: 'Project (Urban Roots)', href: '#project' },
            { label: 'Course Overview', href: '#overview' },
            { label: 'Five Modules', href: '#modules' },
            { label: 'Outcomes', href: '#outcomes' },
            { label: 'Assessment', href: '#assessment' },
            { label: 'References', href: '#references' },
            { label: 'Assignments', href: '#assignments' },
            { label: 'Artefacts', href: '#artefacts' },
            { label: 'Activities & Power Words', href: '#activities' },
            { label: 'Key Learnings', href: '#learnings' },
          ].map((sec) => (
            <a
              key={sec.href}
              href={sec.href}
              className="px-3 py-1 rounded-full bg-white/8 hover:bg-[#D4AF6A] hover:text-[#102522] text-[#FAF8F4] transition-colors"
            >
              {sec.label}
            </a>
          ))}
        </div>
      </div>

      {/* FEATURED PROJECT (Urban Roots Venture Showcase) */}
      <section id="project" className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6 scroll-mt-28">
        <div className="border-b border-[#E5DFD3] pb-4">
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
            Featured Project · Venture &amp; Digital Presence
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14191F] mt-1">
            Project — Urban Roots
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Presentation */}
          <div className="p-5 bg-[#FAF8F4] border border-[#E5DFD3] rounded-2xl flex flex-col justify-between space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
                <FileText className="w-3.5 h-3.5" />
                <span>Presentation</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#14191F]">
                Company Report Presentation
              </h3>
              <p className="text-xs text-[#47505B] leading-relaxed">
                Urban Roots company report slide deck covering strategy, positioning, and venture execution.
              </p>
            </div>
            <a
              href="https://claude.ai/artifact/PJ1skyQUiVJYNFjV4BCGgt#slide-3dd33bdac6c2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#16423C] hover:bg-[#1E564E] text-[#FAF8F4] text-xs font-semibold rounded-full transition-colors"
            >
              <span>Open Presentation</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#D4AF6A]" />
            </a>
          </div>

          {/* Website */}
          <div className="p-5 bg-[#FAF8F4] border border-[#E5DFD3] rounded-2xl flex flex-col justify-between space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
                <Globe className="w-3.5 h-3.5" />
                <span>Website</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#14191F]">
                Urban Roots (Bengaluru)
              </h3>
              <p className="text-xs text-[#47505B] leading-relaxed">
                Live venture website demonstrating audience-centred digital communication and product positioning.
              </p>
            </div>
            <a
              href="https://urbanroots-blr.github.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#16423C] hover:bg-[#1E564E] text-[#FAF8F4] text-xs font-semibold rounded-full transition-colors"
            >
              <span>Visit Website</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#D4AF6A]" />
            </a>
          </div>

          {/* Video (Link Only) */}
          <div className="p-5 bg-[#FAF8F4] border border-[#E5DFD3] rounded-2xl flex flex-col justify-between space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
                <Video className="w-3.5 h-3.5" />
                <span>Video</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#14191F]">
                Executive PREP Introduction
              </h3>
              <p className="text-xs text-[#47505B] leading-relaxed">
                60-second structured personal introduction following the Point · Reason · Example · Point framework.
              </p>
            </div>
            <a
              href={personalProfile.prepVideoIntro.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#16423C] hover:bg-[#1E564E] text-[#FAF8F4] text-xs font-semibold rounded-full transition-colors"
            >
              <span>Watch on YouTube</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#D4AF6A]" />
            </a>
          </div>

          {/* Project LinkedIn */}
          <div className="p-5 bg-[#FAF8F4] border border-[#E5DFD3] rounded-2xl flex flex-col justify-between space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
                <Award className="w-3.5 h-3.5" />
                <span>Venture Network</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#14191F]">
                Urban Roots LinkedIn
              </h3>
              <p className="text-xs text-[#47505B] leading-relaxed">
                Official LinkedIn presence for Urban Roots alongside my personal professional channels.
              </p>
            </div>
            <a
              href="https://www.linkedin.com/in/urban-roots-317228450/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-[#E5DFD3] hover:border-[#A67C37] text-[#14191F] text-xs font-semibold rounded-full transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#16423C]" />
              <span>Open Urban Roots LinkedIn</span>
              <ExternalLink className="w-3 h-3 text-[#A67C37]" />
            </a>
          </div>
        </div>

        {/* Socials Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E5DFD3]">
          <div className="p-4 bg-[#FAF8F4] border border-[#E5DFD3] rounded-xl flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest block">
                Urban Roots Instagram
              </span>
              <span className="text-xs font-medium text-[#14191F]">@urbanroots.blr</span>
            </div>
            <a
              href="https://www.instagram.com/urbanroots.blr/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#E5DFD3] hover:border-[#A67C37] rounded-full text-xs font-semibold text-[#14191F] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#16423C]" />
              <span>Open Instagram</span>
            </a>
          </div>

          <div className="p-4 bg-[#FAF8F4] border border-[#E5DFD3] rounded-xl flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest block">
                Personal LinkedIn
              </span>
              <span className="text-xs font-medium text-[#14191F]">{personalProfile.fullName}</span>
            </div>
            <a
              href={personalProfile.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#E5DFD3] hover:border-[#A67C37] rounded-full text-xs font-semibold text-[#14191F] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#16423C]" />
              <span>Open LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Live Pitch & Classroom Showcase Photos */}
        <div className="pt-4 border-t border-[#E5DFD3] space-y-4">
          <div>
            <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
              Venture Pitch Showcase
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#14191F] mt-0.5">
              Urban Roots — Live Classroom Presentation &amp; Faculty Review
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                src: '/images/urban-roots/pitch-market-share.jpg',
                tag: 'Market Strategy',
                title: 'Target Market Share Pitch',
                caption: 'Presenting Urban Roots’ TAM/SAM/SOM sizing and 5-year Bengaluru kitchen penetration roadmap.',
              },
              {
                src: '/images/urban-roots/pitch-cmo-vishal.jpg',
                tag: 'CMO Leadership',
                title: 'CMO · Growth & Retention Metrics',
                caption: 'Presenting brand positioning, subscription conversion targets, and unit economics as Chief Marketing Officer.',
              },
              {
                src: '/images/urban-roots/pitch-faculty-demo.jpg',
                tag: 'Faculty Review',
                title: 'Live Website Demo & Evaluation',
                caption: 'Post-pitch faculty feedback and Q&A alongside the Urban Roots founding team and live web platform.',
              },
            ].map((photo) => (
              <div
                key={photo.src}
                className="group bg-[#FAF8F4] border border-[#E5DFD3] rounded-2xl overflow-hidden hover:border-[#A67C37] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-video bg-[#F3EFE6] overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 bg-[#102522]/90 border border-[#D4AF6A]/40 text-[#D4AF6A] text-[10px] font-mono font-semibold rounded-full">
                    {photo.tag}
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <h4 className="font-serif text-base font-semibold text-[#14191F]">
                    {photo.title}
                  </h4>
                  <p className="text-xs text-[#47505B] leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 1. COURSE OVERVIEW & OBJECTIVES */}
      <section id="overview" className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6 scroll-mt-28">
        <div className="border-b border-[#E5DFD3] pb-4">
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
            01 · Syllabus Overview
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14191F] mt-1">
            Course Overview
          </h2>
          <p className="text-xs sm:text-sm text-[#47505B] mt-2">
            <strong className="text-[#14191F]">{courseOverviewSB5111.courseCode} — {courseOverviewSB5111.title}</strong>
            <br />
            {courseOverviewSB5111.term} · {courseOverviewSB5111.credits} Credits · {courseOverviewSB5111.evaluationWeight}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-serif text-lg font-semibold text-[#14191F]">
            Course Objectives
          </h3>
          <ol className="space-y-2.5 text-xs sm:text-sm text-[#47505B]">
            {courseOverviewSB5111.officialObjectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-3 leading-relaxed">
                <span className="font-mono font-semibold text-[#A67C37] shrink-0 mt-0.5">{i + 1}.</span>
                <span>{obj}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 2. THE FIVE MODULES */}
      <section id="modules" className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6 scroll-mt-28">
        <div className="border-b border-[#E5DFD3] pb-4">
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
            02 · Curriculum Structure
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14191F] mt-1">
            The Five Modules
          </h2>
        </div>

        <div className="divide-y divide-[#E5DFD3]">
          {courseOverviewSB5111.modules.map((mod) => (
            <div key={mod.number} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#A67C37]">0{mod.number}.</span>
                  <h3 className="font-serif text-lg font-semibold text-[#14191F]">
                    {mod.name}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#47505B] pl-6 leading-relaxed">
                  {mod.focus}
                </p>
              </div>
              <span className="text-[11px] font-mono text-[#16423C] bg-[#EBF5F0] border border-[#C6E2D6] px-3 py-1 rounded-full shrink-0 self-start sm:ml-4">
                {mod.deliverables}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WHAT I WILL BE ABLE TO DO */}
      <section id="outcomes" className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs space-y-5 scroll-mt-28">
        <div className="border-b border-[#E5DFD3] pb-4">
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
            03 · Learning Outcomes
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14191F] mt-1">
            What I Will Be Able to Do
          </h2>
        </div>

        <ul className="space-y-2.5 text-xs sm:text-sm text-[#47505B]">
          {learningOutcomes.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-[#A67C37] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. HOW THE COURSE IS ASSESSED */}
      <section id="assessment" className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs space-y-5 scroll-mt-28">
        <div className="border-b border-[#E5DFD3] pb-4">
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
            04 · Evaluation Rubric
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14191F] mt-1">
            How the Course Is Assessed
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { title: 'Completeness of Structure', weight: '25%', note: 'All required pages live & linked' },
            { title: 'Business Comm Page', weight: '30%', note: 'Modules, assignments & reflections' },
            { title: 'Personal Touch', weight: '20%', note: 'Original voice, video & photos' },
            { title: 'Communication Quality', weight: '15%', note: 'Umbrella message & 7 Cs clarity' },
            { title: 'Professionalism', weight: '10%', note: 'On-time GCR link & online safety' },
          ].map((crit) => (
            <div key={crit.title} className="p-4 bg-[#FAF8F4] border border-[#E5DFD3] rounded-xl space-y-1">
              <span className="font-serif text-2xl font-semibold text-[#16423C] block">{crit.weight}</span>
              <h3 className="text-xs font-bold text-[#14191F]">{crit.title}</h3>
              <p className="text-[11px] text-[#6E7782]">{crit.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. REFERENCE BOOKS AND E-RESOURCES */}
      <section id="references" className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs space-y-5 scroll-mt-28">
        <div className="border-b border-[#E5DFD3] pb-4">
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
            05 · Core Reading List
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14191F] mt-1">
            Reference Books &amp; E-Resources
          </h2>
        </div>

        <ul className="space-y-2 text-xs sm:text-sm text-[#47505B]">
          {referenceBooks.map((book, idx) => (
            <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
              <BookOpen className="w-4 h-4 text-[#A67C37] shrink-0 mt-0.5" />
              <span>{book}</span>
            </li>
          ))}
        </ul>

        <div className="pt-3 border-t border-[#E5DFD3] flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono font-semibold text-[#16423C] uppercase tracking-wider text-[11px] mr-1">
            Online E-Resources:
          </span>
          {onlineResources.map((res) => (
            <a
              key={res.label}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FAF8F4] border border-[#E5DFD3] hover:border-[#A67C37] text-[#14191F] font-medium transition-colors"
            >
              <span>{res.label}</span>
              <ExternalLink className="w-3 h-3 text-[#A67C37]" />
            </a>
          ))}
        </div>
      </section>

      {/* 6. MY ASSIGNMENTS (Structured Ledger Table) */}
      <section id="assignments" className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6 scroll-mt-28">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5DFD3] pb-4">
          <div>
            <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
              06 · Submitted Coursework
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14191F] mt-1">
              My Assignments
            </h2>
          </div>
          <span className="text-xs text-[#16423C] bg-[#EBF5F0] border border-[#C6E2D6] px-3.5 py-1.5 rounded-full font-semibold self-start sm:self-auto">
            3 of 3 Assignments Submitted
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E5DFD3] text-[10px] font-mono uppercase tracking-widest text-[#6E7782]">
                <th className="py-3 pr-4 font-semibold">Assignment</th>
                <th className="py-3 px-4 font-semibold whitespace-nowrap">File</th>
                <th className="py-3 pl-4 font-semibold">What I Learned</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DFD3] text-xs sm:text-sm">
              {assignmentsSB5111.map((asgn) => (
                <tr key={asgn.number} className="align-top">
                  <td className="py-4 pr-4 min-w-[210px]">
                    <span className="font-mono text-[11px] font-semibold text-[#A67C37] block">
                      {asgn.number}
                    </span>
                    <span className="font-serif font-semibold text-[#14191F] text-base block mt-0.5">
                      {asgn.title}
                    </span>
                    <p className="text-xs text-[#6E7782] mt-1 leading-relaxed">
                      {asgn.description}
                    </p>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    {asgn.documentUrl && asgn.documentUrl !== '#' ? (
                      <a
                        href={asgn.documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16423C] hover:text-[#A67C37] underline underline-offset-4"
                      >
                        <span>Open brief</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-xs font-mono text-[#6E7782]">
                        Archived on GCR
                      </span>
                    )}
                  </td>
                  <td className="py-4 pl-4 text-[#47505B] italic leading-relaxed min-w-[240px]">
                    &ldquo;{asgn.learningNote}&rdquo;
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. ASSIGNMENT DOCUMENTS */}
      <section className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
        <div className="border-b border-[#E5DFD3] pb-3">
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
            07 · Document Vault
          </span>
          <h2 className="font-serif text-2xl font-semibold text-[#14191F] mt-1">
            Assignment Documents
          </h2>
          <p className="text-xs text-[#6E7782] mt-1">
            Select a deliverable to inspect or verify its submission record.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {assignmentsSB5111.map((asgn) =>
            asgn.documentUrl && asgn.documentUrl !== '#' ? (
              <a
                key={asgn.number}
                href={asgn.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#16423C] hover:bg-[#1E564E] text-[#FAF8F4] text-xs font-mono font-semibold rounded-full transition-colors shadow-xs"
              >
                <Download className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>{asgn.number.toUpperCase()}: {asgn.documentName}</span>
              </a>
            ) : (
              <span
                key={asgn.number}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#102522] text-[#FAF8F4] text-xs font-mono font-semibold rounded-full border border-[#D4AF6A]/30"
              >
                <FileText className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>{asgn.number.toUpperCase()}: {asgn.documentName}</span>
              </span>
            )
          )}
        </div>
      </section>

      {/* 8. MY ARTEFACTS */}
      <section id="artefacts" className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6 scroll-mt-28">
        <div className="border-b border-[#E5DFD3] pb-4">
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
            08 · Coursework Artefacts
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14191F] mt-1">
            My Artefacts
          </h2>
          <p className="text-xs sm:text-sm text-[#47505B] mt-1 max-w-2xl">
            Frameworks, analytical models, and live websites built during SB5111.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {artefactsData.map((art) => (
            <div
              key={art.id}
              className="bg-[#FAF8F4] border border-[#E5DFD3] rounded-2xl p-5 flex flex-col justify-between hover:border-[#A67C37] transition-all"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
                  {art.category}
                </span>
                <h3 className="font-serif text-lg font-semibold text-[#14191F] leading-snug">
                  {art.title}
                </h3>
                <p className="text-xs text-[#47505B] leading-relaxed">
                  {art.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#E5DFD3] flex items-center justify-between gap-2 text-[11px]">
                <span className="text-[#47505B] font-medium">{art.format}</span>
                {art.linkUrl && art.linkUrl !== '#' ? (
                  <div className="flex items-center gap-3">
                    <a
                      href={art.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono font-semibold text-[#16423C] hover:text-[#A67C37] transition-colors"
                    >
                      <span>Visit Site</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    {art.secondaryLinkUrl && (
                      <a
                        href={art.secondaryLinkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono font-semibold text-[#A67C37] hover:text-[#16423C] transition-colors"
                      >
                        <span>{art.secondaryLinkLabel || 'Link'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ) : (
                  <span className="text-[#6E7782] font-mono">Archived</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. CLASSROOM ACTIVITIES, POWER WORDS & 7 Cs AUDITOR */}
      <section id="activities" className="space-y-8 scroll-mt-28">
        <div className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="border-b border-[#E5DFD3] pb-4">
            <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
              09 · Experiential Learning
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14191F] mt-1">
              Classroom Activities &amp; Power Word Relay
            </h2>
            <p className="text-xs sm:text-sm text-[#47505B] mt-1 max-w-3xl">
              Live speaking labs—JAM, Group Discussion, Parliamentary Debate, Crisis Press Conference,
              60-Second Investor Pitch, Table Topics, and Power Word Relay.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classroomActivitiesData.map((act) => (
              <div
                key={act.id}
                className="group bg-[#FAF8F4] border border-[#E5DFD3] rounded-2xl overflow-hidden hover:border-[#A67C37] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-16/10 bg-[#F3EFE6] overflow-hidden">
                    <Image
                      src={act.imageUrl}
                      alt={act.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102522]/45 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#102522]/90 border border-[#D4AF6A]/35 text-[#D4AF6A] text-[10px] font-mono font-semibold rounded-full">
                      {act.dateTag}
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <h3 className="font-serif text-xl font-semibold text-[#14191F]">
                      {act.name}
                    </h3>
                    <p className="text-xs text-[#47505B] leading-relaxed">
                      {act.description}
                    </p>

                    <div className="p-3.5 bg-white rounded-xl border border-[#E5DFD3] text-xs space-y-2">
                      <div>
                        <span className="font-mono font-semibold text-[#16423C] block text-[10px] uppercase">
                          My Role
                        </span>
                        <p className="text-[#14191F] mt-0.5">{act.role}</p>
                      </div>
                      <div className="pt-2 border-t border-[#E5DFD3]">
                        <span className="font-mono font-semibold text-[#A67C37] block text-[10px] uppercase">
                          What I Learned
                        </span>
                        <p className="text-[#47505B] italic mt-0.5 leading-relaxed">
                          &ldquo;{act.learning}&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Power Words Grid inside Activities */}
          <div id="power-words" className="pt-6 border-t border-[#E5DFD3] space-y-5 scroll-mt-28">
            <div>
              <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
                Power Word Relay · Linguistic Precision
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#14191F] mt-1">
                My Five Power Words &amp; Sentences
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {powerWordsData.map((pw, i) => (
                <div
                  key={pw.id}
                  className="bg-[#FAF8F4] border border-[#E5DFD3] rounded-2xl p-5 flex flex-col justify-between hover:border-[#A67C37] transition-all space-y-3"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[#6E7782]">
                    <span>POWER PHRASE 0{i + 1}</span>
                    <Sparkles className="w-4 h-4 text-[#A67C37]" />
                  </div>

                  <div className="p-3.5 bg-[#102522] text-[#FAF8F4] rounded-xl border border-[#D4AF6A]/30">
                    <span className="text-[10px] text-[#D4AF6A] block uppercase font-mono mb-1">
                      {pw.context}
                    </span>
                    <h4 className="font-serif text-base font-semibold text-[#FAF8F4] leading-snug">
                      {pw.wordOrSentence}
                    </h4>
                  </div>

                  <p className="text-xs text-[#47505B] italic bg-white p-3 rounded-xl border border-[#E5DFD3] leading-relaxed">
                    &ldquo;{pw.personalSentence}&rdquo;
                  </p>

                  <p className="text-xs text-[#47505B] leading-relaxed">
                    <span className="font-mono font-semibold text-[#A67C37] uppercase text-[10px] mr-1">
                      Strategic Value:
                    </span>
                    {pw.strategicValue}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive 7 Cs Auditor */}
        <div id="seven-cs" className="scroll-mt-28">
          <SevenCsTool />
        </div>
      </section>

      {/* 10. MY KEY LEARNINGS */}
      <section id="learnings" className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs space-y-8 scroll-mt-28">
        <div className="border-b border-[#E5DFD3] pb-4">
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
            10 · Deep Reflections
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14191F] mt-1">
            My Key Learnings
          </h2>
          <p className="text-xs sm:text-sm text-[#47505B] mt-1 max-w-3xl">
            Authentic insights across all five modules linking theory to classroom simulations and leadership practice.
          </p>
        </div>

        <div className="space-y-8">
          {keyLearningsData.map((mod) => (
            <div key={mod.moduleNumber} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#E5DFD3]">
                <div>
                  <span className="text-[10px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
                    Module 0{mod.moduleNumber}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#14191F]">
                    {mod.moduleName}
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#6E7782]">
                  {mod.points.length} Core Takeaways
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {mod.points.map((pt, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-[#FAF8F4] border border-[#E5DFD3] rounded-xl space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
                        Insight 0{idx + 1}
                      </span>
                      <h4 className="font-serif text-base font-semibold text-[#14191F] leading-snug">
                        {pt.concept}
                      </h4>
                      <p className="text-xs text-[#47505B] leading-relaxed">
                        {pt.explanation}
                      </p>
                    </div>

                    <div className="space-y-2.5 pt-3 border-t border-[#E5DFD3]">
                      <div className="text-[11px] text-[#47505B]">
                        <span className="font-mono font-semibold text-[#14191F] block text-[10px] uppercase mb-0.5">
                          Applied Example
                        </span>
                        <p className="italic leading-relaxed">&ldquo;{pt.example}&rdquo;</p>
                      </div>
                      <div className="text-[11px] text-[#16423C] bg-[#EBF5F0]/75 p-2.5 rounded-lg border border-[#C6E2D6]">
                        <span className="font-mono font-semibold block text-[10px] uppercase text-[#16423C] mb-0.5">
                          Leadership Anchor
                        </span>
                        <p className="leading-relaxed">{pt.leadershipConnection}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
