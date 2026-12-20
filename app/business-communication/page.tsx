import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckCircle2,
  FileText,
  Download,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import {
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
  description: 'Comprehensive SB5111 coursework portfolio: 5 core modules, all 3 submitted assignments, classroom activities, key learnings, and power words.',
};

export default function BusinessCommunicationPage() {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      {/* Flagship Monograph Hero Header */}
      <div className="bg-[#102522] text-[#FAF8F4] rounded-3xl p-8 sm:p-10 md:p-14 border border-[#D4AF6A]/25 shadow-lg">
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

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-[#FAF8F4] tracking-tight">
              {courseOverviewSB5111.title}
            </h1>
            <p className="text-sm sm:text-base text-[#C7D5D1] max-w-2xl leading-relaxed">
              The flagship communications monograph for Semester 1 MBA—documenting executive presence, stakeholder empathy, Aristotle’s rhetorical triangle, conflict navigation, and responsible AI fluency.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-2.5">
            <Link
              href="#assignments"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#D4AF6A] hover:bg-[#c39b54] text-[#102522] text-xs font-bold rounded-full transition-colors shadow-sm"
            >
              <span>Jump to Assignments</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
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
        <div className="mt-8">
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
          <span className="text-[#A8BDB8] mr-1">Sections:</span>
          {[
            { label: 'Modules', href: '#modules' },
            { label: 'Assignments', href: '#assignments' },
            { label: 'Artefacts', href: '#artefacts' },
            { label: 'Activities', href: '#activities' },
            { label: '7 Cs Auditor', href: '#seven-cs' },
            { label: 'Key Learnings', href: '#learnings' },
            { label: 'Power Words', href: '#power-words' },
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

      {/* SECTION A: Course Overview & 5 Modules */}
      <section id="modules" className="space-y-8 scroll-mt-28">
        <div>
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
            Syllabus Architecture
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#14191F] mt-1 tracking-tight">
            Official Objectives &amp; Five Core Modules
          </h2>
          <p className="text-xs sm:text-sm text-[#47505B] mt-1.5 max-w-3xl leading-relaxed">
            SB5111 bridges classical rhetorical discipline with modern executive communication across five progressive modules.
          </p>
        </div>

        <div className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
          <h3 className="text-[11px] font-mono font-semibold text-[#16423C] uppercase tracking-widest">
            Course Learning Objectives
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {courseOverviewSB5111.officialObjectives.map((obj, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#47505B] leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#A67C37] shrink-0 mt-0.5" />
                <span>{obj}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {courseOverviewSB5111.modules.map((mod) => (
            <div
              key={mod.number}
              className="bg-white border border-[#E5DFD3] rounded-2xl p-5 shadow-xs hover:border-[#A67C37] transition-all flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <span className="text-[11px] font-mono font-semibold text-[#A67C37]">
                  MODULE 0{mod.number}
                </span>
                <h4 className="font-serif text-base font-semibold text-[#14191F] leading-snug">
                  {mod.name}
                </h4>
                <p className="text-xs text-[#47505B] leading-relaxed">
                  {mod.focus}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E5DFD3] text-[11px] text-[#6E7782]">
                <span className="font-mono font-semibold text-[#16423C] block mb-0.5 uppercase text-[10px]">
                  Deliverables
                </span>
                <span>{mod.deliverables}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION B: Assignments */}
      <section id="assignments" className="space-y-8 scroll-mt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#E5DFD3] pt-14">
          <div>
            <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
              Assessment Portfolio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#14191F] mt-1 tracking-tight">
              Submitted Assignments
            </h2>
            <p className="text-xs sm:text-sm text-[#47505B] mt-1 max-w-2xl">
              All three term submissions with documented reflection notes, deliverables, and assignment briefs.
            </p>
          </div>

          <div className="text-xs text-[#16423C] bg-[#EBF5F0] border border-[#C6E2D6] px-3.5 py-1.5 rounded-full font-semibold self-start sm:self-auto">
            3 of 3 Assignments Submitted
          </div>
        </div>

        <div className="space-y-6">
          {assignmentsSB5111.map((asgn) => (
            <div
              key={asgn.number}
              className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs hover:border-[#A67C37] transition-all space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[#A67C37] font-mono uppercase">{asgn.number}</span>
                    <span className="text-[#D3CBB9]">·</span>
                    <span className="font-mono text-[#6E7782]">{asgn.courseCode}</span>
                    <span className="text-[#D3CBB9]">·</span>
                    <span className="inline-flex items-center gap-1 text-[#1E6B52] font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {asgn.status}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#14191F]">
                    {asgn.title}
                  </h3>
                </div>

                <div className="shrink-0">
                  {asgn.documentUrl && asgn.documentUrl !== '#' ? (
                    <a
                      href={asgn.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#16423C] hover:bg-[#1E564E] text-[#FAF8F4] text-xs font-semibold rounded-full transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 text-[#D4AF6A]" />
                      <span>View Brief ({asgn.documentName})</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#F3EFE6] text-[#47505B] text-xs font-medium rounded-full border border-[#E5DFD3]">
                      <FileText className="w-3.5 h-3.5 text-[#A67C37]" />
                      <span>Archived on GCR ({asgn.documentName})</span>
                    </span>
                  )}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#47505B] leading-relaxed">
                {asgn.description}
              </p>

              <div className="bg-[#FAF8F4] border border-[#E5DFD3] border-l-4 border-l-[#A67C37] rounded-xl p-4 sm:p-5">
                <span className="font-mono font-semibold text-[#A67C37] block uppercase tracking-widest text-[10px] mb-1">
                  What I Learned
                </span>
                <p className="font-serif italic text-sm sm:text-base leading-relaxed text-[#14191F]">
                  &ldquo;{asgn.learningNote}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION C: Artefacts */}
      <section id="artefacts" className="space-y-8 scroll-mt-28">
        <div className="border-t border-[#E5DFD3] pt-14">
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
            Coursework Artefacts
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#14191F] mt-1 tracking-tight">
            Artefacts, Models &amp; Frameworks
          </h2>
          <p className="text-xs sm:text-sm text-[#47505B] mt-1 max-w-2xl">
            Strategic templates and analytical deliverables built during SB5111—from executive Message Houses to stakeholder diagnostic grids.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {artefactsData.map((art) => (
            <div
              key={art.id}
              className="bg-white border border-[#E5DFD3] rounded-2xl p-6 shadow-xs flex flex-col justify-between hover:border-[#A67C37] transition-all"
            >
              <div className="space-y-2.5">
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

      {/* SECTION D: Classroom Activities */}
      <section id="activities" className="space-y-8 scroll-mt-28">
        <div className="border-t border-[#E5DFD3] pt-14">
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
            Experiential Learning
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#14191F] mt-1 tracking-tight">
            Classroom Activities &amp; Simulations
          </h2>
          <p className="text-xs sm:text-sm text-[#47505B] mt-1 max-w-3xl">
            Live speaking and communication labs: Just a Minute (JAM), Group Discussion, Parliamentary Debate, Crisis Press Conference, 60-Second Investor Pitch, Table Topics, and Power Word Relay.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classroomActivitiesData.map((act) => (
            <div
              key={act.id}
              className="group bg-white border border-[#E5DFD3] rounded-2xl overflow-hidden shadow-xs hover:border-[#A67C37] hover:shadow-md transition-all flex flex-col justify-between"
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

                <div className="p-6 space-y-3.5">
                  <h3 className="font-serif text-xl font-semibold text-[#14191F]">
                    {act.name}
                  </h3>

                  <p className="text-xs text-[#47505B] leading-relaxed">
                    {act.description}
                  </p>

                  <div className="p-3.5 bg-[#FAF8F4] rounded-xl border border-[#E5DFD3] text-xs space-y-2">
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

              <div className="px-6 py-3.5 text-[11px] font-mono text-[#6E7782] flex items-center justify-between border-t border-[#E5DFD3]/70">
                <span>Experiential Log</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#1E6B52]" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 7 Cs Auditor */}
      <section id="seven-cs" className="scroll-mt-28">
        <SevenCsTool />
      </section>

      {/* SECTION E: Key Learnings */}
      <section id="learnings" className="space-y-8 scroll-mt-28">
        <div className="border-t border-[#E5DFD3] pt-14">
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
            Deep Reflections
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#14191F] mt-1 tracking-tight">
            Key Learnings Across All Five Modules
          </h2>
          <p className="text-xs sm:text-sm text-[#47505B] mt-1 max-w-3xl">
            Authentic insights connecting lecture concepts directly to classroom simulations, personal experience, and executive leadership practice.
          </p>
        </div>

        <div className="space-y-8">
          {keyLearningsData.map((mod) => (
            <div
              key={mod.moduleNumber}
              className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6"
            >
              <div className="border-b border-[#E5DFD3] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
                    Module 0{mod.moduleNumber} Reflection
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#14191F] mt-0.5">
                    {mod.moduleName}
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#6E7782] bg-[#FAF8F4] border border-[#E5DFD3] px-3 py-1 rounded-full self-start sm:self-auto">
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

      {/* SECTION F: Power Words */}
      <section id="power-words" className="space-y-8 scroll-mt-28">
        <div className="border-t border-[#E5DFD3] pt-14">
          <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
            Linguistic Precision
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#14191F] mt-1 tracking-tight">
            My Five Power Words &amp; Sentences
          </h2>
          <p className="text-xs sm:text-sm text-[#47505B] mt-1 max-w-3xl">
            Selected vocabulary and framing phrases adopted from class, each demonstrated in personal usage with strategic rationale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {powerWordsData.map((pw, i) => (
            <div
              key={pw.id}
              className="bg-white border border-[#E5DFD3] rounded-2xl p-6 shadow-xs flex flex-col justify-between hover:border-[#A67C37] transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#6E7782]">
                  <span>POWER PHRASE 0{i + 1}</span>
                  <Sparkles className="w-4 h-4 text-[#A67C37]" />
                </div>

                <div className="p-4 bg-[#102522] text-[#FAF8F4] rounded-xl border border-[#D4AF6A]/30">
                  <span className="text-[10px] text-[#D4AF6A] block uppercase font-mono mb-1">
                    {pw.context}
                  </span>
                  <h3 className="font-serif text-base sm:text-lg font-semibold text-[#FAF8F4] leading-snug">
                    {pw.wordOrSentence}
                  </h3>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="font-mono font-semibold text-[#16423C] block text-[10px] uppercase mb-1">
                      Personal Usage
                    </span>
                    <p className="text-[#47505B] italic bg-[#FAF8F4] p-3.5 rounded-xl border border-[#E5DFD3] leading-relaxed">
                      &ldquo;{pw.personalSentence}&rdquo;
                    </p>
                  </div>

                  <div>
                    <span className="font-mono font-semibold text-[#A67C37] block text-[10px] uppercase mb-1">
                      Strategic Value
                    </span>
                    <p className="text-[#47505B] leading-relaxed">
                      {pw.strategicValue}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
