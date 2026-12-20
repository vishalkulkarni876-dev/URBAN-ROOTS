import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Target,
  Download,
  Compass,
} from 'lucide-react';
import {
  personalProfile,
  assignmentsSB5111,
  recommendedVideosData,
  blogPostsData,
} from '@/lib/portfolio-data';
import { countWords } from '@/lib/rules';
import { PrepVideoModal } from '@/components/PrepVideoModal';
import heroPortraitImage from '@/src/assets/images/regenerated_image_1793020086810.jpg';

export default function HomePage() {
  const { umbrellaMessage, pillars } = personalProfile;

  return (
    <div className="pb-24">
      {/* Editorial Hero Band */}
      <section className="relative border-b border-[#E5DFD3] bg-editorial-grid overflow-hidden">
        <div className="pt-10 pb-16 md:pt-16 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Executive Identity & Message House */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-3 text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
                <span className="h-[1px] w-8 bg-[#A67C37]" aria-hidden="true" />
                <span>{personalProfile.programme} · {personalProfile.batch}</span>
              </div>

              <div className="space-y-3">
                <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-[#14191F] tracking-tight leading-[1.08]">
                  {personalProfile.fullName}
                </h1>
                <p className="text-sm sm:text-base font-medium text-[#47505B]">
                  Semester 1 MBA Portfolio · Course:{' '}
                  <span className="font-mono text-[#16423C] font-semibold">
                    {personalProfile.courseCode}
                  </span>{' '}
                  {personalProfile.courseName}
                </p>
              </div>

              {/* Message House Architectural Callout */}
              <div className="relative p-6 sm:p-7 bg-white border border-[#E5DFD3] border-l-4 border-l-[#A67C37] rounded-xl shadow-xs space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono font-semibold text-[#6E7782] uppercase tracking-widest">
                  <span>The Message House · Umbrella Thesis</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F6EFE2] text-[#8A6427] border border-[#E3D4B4]">
                    {countWords(umbrellaMessage)} / 15 words
                  </span>
                </div>
                <blockquote className="font-serif italic text-xl sm:text-2xl md:text-[26px] font-medium text-[#14191F] leading-snug">
                  &ldquo;{umbrellaMessage}&rdquo;
                </blockquote>
                <p className="text-xs text-[#6E7782] leading-relaxed">
                  An executive stance uniting quantitative managerial rigor with empathetic, high-trust stakeholder communication.
                </p>
              </div>

              {/* Concise Editorial Intro */}
              <p className="text-sm sm:text-base text-[#47505B] leading-relaxed max-w-2xl">
                Welcome to my official MBA portfolio and digital communication journey. Crafted for
                recruiters evaluating my strategic candidacy, faculty assessing Assignment 3 in
                SB5111, and peers collaborating on executive coursework across all four semesters.
              </p>

              {/* Action CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/business-communication"
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold text-[#FAF8F4] bg-[#16423C] hover:bg-[#1E564E] rounded-full transition-all shadow-sm"
                >
                  <span>Explore SB5111 Portfolio</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF6A]" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold text-[#14191F] bg-white border border-[#E5DFD3] hover:border-[#A67C37] hover:bg-[#F3EFE6]/50 rounded-full transition-all"
                >
                  <span>Executive Profile</span>
                </Link>
                <Link
                  href="/journey"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-xs sm:text-sm font-semibold text-[#47505B] hover:text-[#16423C] transition-colors"
                >
                  <Compass className="w-4 h-4 text-[#A67C37]" />
                  <span>4-Semester Roadmap</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Editorial Framed Portrait */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Decorative offset accent frame */}
                <div
                  className="hidden sm:block absolute -inset-3 translate-x-2 translate-y-2 rounded-2xl border border-[#D4AF6A]/45 pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative aspect-4/5 rounded-2xl overflow-hidden shadow-lg border border-[#E5DFD3] bg-[#F3EFE6]">
                  <Image
                    src={heroPortraitImage}
                    alt="VISHAL K K SAGAR — MBA Candidate"
                    fill
                    sizes="(max-width: 768px) 100vw, 450px"
                    className="object-cover object-top scale-[1.06]"
                    priority
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102522]/90 via-[#102522]/20 to-transparent" />

                  <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 text-[#FAF8F4] space-y-1.5">
                    <span className="inline-block font-mono text-[10px] uppercase tracking-widest text-[#D4AF6A]">
                      MBA Candidate · Semester 1
                    </span>
                    <div className="font-serif text-2xl font-semibold tracking-tight">
                      {personalProfile.fullName}
                    </div>
                    <div className="flex items-center gap-2.5 pt-1 text-[11px] text-[#C7D5D1]">
                      <span>Batch 2026–2028</span>
                      <span aria-hidden="true" className="text-[#D4AF6A]">·</span>
                      <span>Strategy &amp; Executive Communication</span>
                    </div>
                  </div>
                </div>

                {/* Verified Brief Plaque */}
                <div className="relative mt-4 p-4 bg-white border border-[#E5DFD3] rounded-xl shadow-xs flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#EBF5F0] text-[#16423C] border border-[#C6E2D6] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#14191F] block">
                        Assignment 3 Verified
                      </span>
                      <span className="text-[11px] text-[#6E7782]">
                        GCR Public Submission · 7 Cs Standard
                      </span>
                    </div>
                  </div>
                  <Link
                    href="/assets/aistudio/Assignment3_Build_Your_Own_Website.docx_2897e707.pdf"
                    target="_blank"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F6EFE2] hover:bg-[#EDE1C8] text-[#8A6427] text-xs font-semibold transition-colors shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Brief PDF</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Executive Key Metrics Strip */}
          <div className="mt-14 pt-8 border-t border-[#E5DFD3] grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '07', label: 'Semester 1 Courses', sub: 'Core MBA Foundations' },
              { value: '05', label: 'SB5111 Modules', sub: 'Leadership to AI Era' },
              { value: '03', label: 'Submitted Assignments', sub: '100% Rubric Coverage' },
              { value: '04', label: 'Semesters Mapped', sub: '2026–2028 Curriculum' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-3.5">
                <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#16423C]">
                  {stat.value}
                </span>
                <div>
                  <span className="text-xs font-bold text-[#14191F] block">{stat.label}</span>
                  <span className="text-[11px] text-[#6E7782]">{stat.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="space-y-20 md:space-y-28 pt-16 md:pt-24">
        {/* Three Supporting Pillars */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
                The Message House · Architectural Pillars
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#14191F] mt-1.5 tracking-tight">
                Three Pillars of Professional Ethos
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#47505B] max-w-md leading-relaxed">
              Every narrative in this portfolio rests on three mutually reinforcing pillars connecting classroom theory directly to executive capability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="group bg-white border border-[#E5DFD3] rounded-2xl p-7 shadow-xs hover:border-[#A67C37] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-semibold text-[#A67C37]/80">
                      0{idx + 1}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#F6EFE2] text-[#16423C] flex items-center justify-center group-hover:bg-[#16423C] group-hover:text-[#D4AF6A] transition-colors">
                      <Target className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#14191F] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#16423C] tracking-wide">
                    {pillar.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#47505B] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#E5DFD3] flex items-center justify-between text-[11px] font-mono text-[#6E7782]">
                  <span>Supports Umbrella Thesis</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1E6B52]" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 60-Second PREP Studio */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <PrepVideoModal />
        </section>

        {/* SB5111 Flagship Monograph Band */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-[#102522] text-[#FAF8F4] rounded-3xl p-8 sm:p-10 md:p-14 border border-[#D4AF6A]/25 shadow-lg">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/12">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold text-[#D4AF6A] uppercase tracking-widest">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Flagship Coursework · 30% Evaluation Weight</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F4] tracking-tight">
                  Business Communication (SB5111)
                </h2>
                <p className="text-xs sm:text-sm text-[#C7D5D1] max-w-2xl leading-relaxed">
                  A disciplined showcase of executive presence, rhetorical persuasion, and audience-centred strategy—documenting all three submitted assignments and experiential learnings.
                </p>
              </div>

              <Link
                href="/business-communication"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#D4AF6A] hover:bg-[#c39b54] text-[#102522] text-xs font-bold rounded-full transition-colors shrink-0 shadow-sm"
              >
                <span>Open Full Course Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-6">
              {assignmentsSB5111.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#17332F] border border-white/10 hover:border-[#D4AF6A]/45 rounded-2xl p-6 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-[#D4AF6A]">{item.number}</span>
                      <span className="text-[11px] text-[#7CD4B2] font-medium inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        {item.status}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#FAF8F4] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#C7D5D1] leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 text-xs">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#A8BDB8] block mb-1.5">
                      Key Reflection
                    </span>
                    <p className="text-xs text-[#FAF8F4]/90 italic line-clamp-2 leading-relaxed">
                      &ldquo;{item.learningNote}&rdquo;
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Urban Roots Featured Website Banner */}
            <div className="mt-8 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[#D4AF6A] block">
                  Featured Web Project · Urban Roots
                </span>
                <p className="text-xs sm:text-sm text-[#C7D5D1] mt-1">
                  Explore the live Urban Roots website built as part of my digital portfolio &amp; venture work.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start sm:self-auto">
                <a
                  href="https://urbanroots-blr.github.io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-[#D4AF6A] text-[#FAF8F4] hover:text-[#102522] border border-white/15 rounded-full text-xs font-semibold transition-colors"
                >
                  <span>Visit Urban Roots</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/urban-roots-317228450/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-[#D4AF6A] text-[#FAF8F4] hover:text-[#102522] border border-white/15 rounded-full text-xs font-semibold transition-colors"
                >
                  <span>Urban Roots LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Curated Talks Preview */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
                Curated Leadership Library
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#14191F] mt-1.5 tracking-tight">
                Recommended Talks &amp; Takeaways
              </h2>
              <p className="text-xs sm:text-sm text-[#47505B] mt-2 max-w-xl leading-relaxed">
                Five foundational addresses on trust, vocal presence, statistical storytelling, and purpose—verified against official public archives.
              </p>
            </div>

            <Link
              href="/videos"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16423C] hover:text-[#A67C37] transition-colors shrink-0"
            >
              <span>View All 5 Talks</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendedVideosData.slice(0, 3).map((video) => (
              <div
                key={video.id}
                className="group bg-white border border-[#E5DFD3] rounded-2xl overflow-hidden shadow-xs hover:border-[#A67C37] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video bg-[#F3EFE6] overflow-hidden">
                    <Image
                      src={video.imageUrl}
                      alt={video.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102522]/60 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 bg-[#102522]/90 text-[#D4AF6A] text-[10px] font-mono rounded-full border border-[#D4AF6A]/30">
                      {video.duration}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="text-[11px] font-mono text-[#6E7782] uppercase tracking-wide">
                      {video.speaker} · {video.event}
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#14191F] leading-snug">
                      {video.title}
                    </h3>
                    <div className="pt-3 text-xs text-[#47505B] italic border-t border-[#E5DFD3] leading-relaxed">
                      <span className="font-mono text-[10px] font-semibold text-[#A67C37] uppercase not-italic block mb-1">
                        My Takeaway
                      </span>
                      &ldquo;{video.oneLineTakeaway}&rdquo;
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16423C] hover:text-[#A67C37] transition-colors"
                  >
                    <span>Watch Official Talk</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reflective Journal Preview */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="border-t border-[#E5DFD3] pt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
                  Reflective Thinking
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#14191F] mt-1.5 tracking-tight">
                  Executive Journal &amp; Write-Ups
                </h2>
                <p className="text-xs sm:text-sm text-[#47505B] mt-2 max-w-xl leading-relaxed">
                  Candid essays examining extempore composure during JAM, the anatomy of conflict apologies, and lessons in narrative framing.
                </p>
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16423C] hover:text-[#A67C37] transition-colors shrink-0"
              >
                <span>Read All 4 Essays</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogPostsData.slice(0, 2).map((post) => (
                <article
                  key={post.id}
                  className="bg-white border border-[#E5DFD3] rounded-2xl p-7 shadow-xs hover:border-[#A67C37] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-[#6E7782]">
                      <span className="font-semibold text-[#A67C37] uppercase">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#14191F] leading-snug">
                      <Link href={`/blog/${post.slug}`} className="hover:text-[#16423C] transition-colors">
                        {post.title}
                      </Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-[#47505B] leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E5DFD3] flex items-center justify-between">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16423C] hover:text-[#A67C37] transition-colors"
                    >
                      <span>Read Full Essay</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Urban Roots Featured Website Banner */}
            <div className="mt-8 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[#D4AF6A] block">
                  Featured Web Project · Urban Roots
                </span>
                <p className="text-xs sm:text-sm text-[#C7D5D1] mt-1">
                  Explore the live Urban Roots website built as part of my digital portfolio &amp; venture work.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start sm:self-auto">
                <a
                  href="https://urbanroots-blr.github.io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-[#D4AF6A] text-[#FAF8F4] hover:text-[#102522] border border-white/15 rounded-full text-xs font-semibold transition-colors"
                >
                  <span>Visit Urban Roots</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/urban-roots-317228450/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-[#D4AF6A] text-[#FAF8F4] hover:text-[#102522] border border-white/15 rounded-full text-xs font-semibold transition-colors"
                >
                  <span>Urban Roots LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Audience-Centred Stakeholder Directory */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-[#F3EFE6] border border-[#E5DFD3] rounded-3xl p-8 sm:p-12">
            <div className="text-center max-w-xl mx-auto space-y-2 mb-10">
              <span className="text-[11px] font-mono font-semibold text-[#A67C37] tracking-widest uppercase">
                Audience-Centred Navigation
              </span>
              <h2 className="font-serif text-3xl font-semibold text-[#14191F]">
                Explore by Stakeholder Purpose
              </h2>
              <p className="text-xs sm:text-sm text-[#47505B]">
                Applying Barrett’s foundational question: &ldquo;Who are they and what do they need?&rdquo;
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  href: '/about',
                  audience: '01 · For Recruiters',
                  title: 'Candidate Dossier',
                  desc: '150–250 word executive profile, core competencies, and consulting goals.',
                },
                {
                  href: '/business-communication',
                  audience: '02 · For Faculty',
                  title: 'SB5111 Coursework',
                  desc: 'All 5 modules, submitted assignments, power words, and activity logs.',
                },
                {
                  href: '/journey',
                  audience: '03 · For Classmates',
                  title: 'MBA Curriculum',
                  desc: '4-semester roadmap detailing active Semester 1 and future electives.',
                },
                {
                  href: '/gallery',
                  audience: '04 · For Peers & Family',
                  title: 'Campus Gallery',
                  desc: 'Curated documentary timeline of classroom debates and campus life.',
                },
              ].map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="bg-white p-6 rounded-2xl border border-[#E5DFD3] hover:border-[#16423C] transition-all shadow-xs group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest block mb-2">
                      {card.audience}
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-[#14191F] group-hover:text-[#16423C] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#6E7782] mt-1.5 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E5DFD3]/70 flex items-center justify-between text-xs font-semibold text-[#16423C]">
                    <span>Open Section</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#A67C37] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Urban Roots Featured Website Banner */}
            <div className="mt-8 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[#D4AF6A] block">
                  Featured Web Project · Urban Roots
                </span>
                <p className="text-xs sm:text-sm text-[#C7D5D1] mt-1">
                  Explore the live Urban Roots website built as part of my digital portfolio &amp; venture work.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start sm:self-auto">
                <a
                  href="https://urbanroots-blr.github.io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-[#D4AF6A] text-[#FAF8F4] hover:text-[#102522] border border-white/15 rounded-full text-xs font-semibold transition-colors"
                >
                  <span>Visit Urban Roots</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/urban-roots-317228450/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-[#D4AF6A] text-[#FAF8F4] hover:text-[#102522] border border-white/15 rounded-full text-xs font-semibold transition-colors"
                >
                  <span>Urban Roots LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
