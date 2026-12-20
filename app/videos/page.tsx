import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Video,
  ExternalLink,
  Clock,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { recommendedVideosData } from '@/lib/portfolio-data';

export const metadata = {
  title: 'Recommended Talks & Lectures · VISHAL K K SAGAR MBA Portfolio',
  description: 'Five verified executive talks on leadership communication, trust, vocal mechanics, and statistical storytelling with personal reflections.',
};

export default function RecommendedVideosPage() {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="border-b border-[#E5DFD3] pb-8 space-y-2">
        <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
          <Video className="w-4 h-4" />
          <span>Curated Executive Talks · Library</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#14191F] tracking-tight">
          Recommended Talks &amp; Lectures
        </h1>
        <p className="text-sm sm:text-base text-[#47505B] max-w-3xl leading-relaxed">
          Five seminal addresses featured in the SB5111 syllabus. Each talk links directly to its official archive alongside a personal one-line takeaway and strategic reflection.
        </p>
      </div>

      {/* Compliance Bar */}
      <div className="bg-white border border-[#E5DFD3] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-2xs">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#1E6B52] shrink-0" />
          <span className="text-[#47505B]">
            Source Integrity: Direct external links to official TED and Stanford University archives. No unauthorized re-uploads.
          </span>
        </div>
        <span className="font-mono font-semibold text-[#16423C] bg-[#EBF5F0] border border-[#C6E2D6] px-3 py-1 rounded-full self-start sm:self-auto">
          5 of 5 Verified
        </span>
      </div>

      {/* Talks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {recommendedVideosData.map((talk, idx) => (
          <div
            key={talk.id}
            className="group bg-white border border-[#E5DFD3] rounded-2xl overflow-hidden shadow-xs hover:border-[#A67C37] hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-video bg-[#F3EFE6] overflow-hidden">
                <Image
                  src={talk.imageUrl}
                  alt={talk.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102522]/65 via-transparent to-transparent" />

                <div className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#102522]/90 border border-[#D4AF6A]/40 text-[#D4AF6A] text-[10px] font-mono rounded-full">
                  TALK 0{idx + 1}
                </div>

                <div className="absolute bottom-3 right-3 px-2.5 py-0.5 bg-[#102522]/90 text-[#FAF8F4] text-[10px] font-mono rounded-full flex items-center gap-1 border border-white/15">
                  <Clock className="w-3 h-3 text-[#D4AF6A]" />
                  <span>{talk.duration}</span>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <div className="text-[11px] font-mono text-[#6E7782] uppercase tracking-wide">
                    {talk.speaker} · {talk.event}
                  </div>
                  <h2 className="font-serif text-xl font-semibold text-[#14191F] mt-1 leading-snug">
                    {talk.title}
                  </h2>
                </div>

                <div className="p-4 bg-[#FAF8F4] rounded-xl border border-[#E5DFD3] border-l-2 border-l-[#A67C37] text-xs">
                  <span className="font-mono font-semibold text-[#A67C37] block text-[10px] uppercase mb-1">
                    My One-Line Takeaway
                  </span>
                  <p className="text-[#14191F] italic leading-relaxed">
                    &ldquo;{talk.oneLineTakeaway}&rdquo;
                  </p>
                </div>

                <div className="text-xs text-[#47505B] space-y-1">
                  <span className="font-mono font-semibold text-[#16423C] block text-[10px] uppercase">
                    Strategic Context
                  </span>
                  <p className="leading-relaxed">
                    {talk.extendedReflection}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 pt-0">
              <a
                href={talk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#16423C] hover:bg-[#1E564E] text-[#FAF8F4] text-xs font-semibold rounded-full transition-colors shadow-xs"
              >
                <span>Watch on Official Source</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D4AF6A]" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Continuous Learning Callout */}
      <div className="p-6 sm:p-8 bg-[#F3EFE6] border border-[#E5DFD3] rounded-2xl text-xs text-[#47505B] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="font-serif font-semibold text-[#14191F] block text-base">
            Continuous Media Exploration
          </span>
          <p className="max-w-2xl leading-relaxed">
            These five foundational talks anchor my understanding of rhetoric and leadership presence. Guest lectures and corporate executive addresses will be added here throughout Semesters 2–4.
          </p>
        </div>
        <Link
          href="/business-communication"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16423C] hover:text-[#A67C37] shrink-0"
        >
          <span>Back to Coursework</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
