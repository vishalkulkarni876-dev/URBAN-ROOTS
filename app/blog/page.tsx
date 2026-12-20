import React from 'react';
import Link from 'next/link';
import { FileText, Calendar, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { blogPostsData } from '@/lib/portfolio-data';

export const metadata = {
  title: 'Journal & Reflective Write-Ups · VISHAL K K SAGAR MBA Portfolio',
  description: 'Reflective business communication essays and classroom write-ups by VISHAL K K SAGAR, Semester 1 MBA candidate.',
};

export default function BlogLandingPage() {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <div className="border-b border-[#E5DFD3] pb-8 space-y-2">
        <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
          <FileText className="w-4 h-4" />
          <span>Reflective Journal · Essays</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#14191F] tracking-tight">
          My Blog &amp; Write-Ups
        </h1>
        <p className="text-sm sm:text-base text-[#47505B] max-w-2xl leading-relaxed">
          Essays examining extempore composure, rhetorical framing, conflict repair, and the transition from tactical execution to strategic stewardship.
        </p>
      </div>

      {/* Articles Feed */}
      <div className="space-y-6">
        {blogPostsData.map((post, idx) => (
          <article
            key={post.id}
            className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs hover:border-[#A67C37] hover:shadow-md transition-all space-y-4"
          >
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#6E7782]">
              <span className="font-semibold text-[#A67C37] uppercase">0{idx + 1} · {post.category}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#A67C37]" />
                <span>{post.date}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#A67C37]" />
                <span>{post.readTime}</span>
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14191F] leading-snug">
              <Link href={`/blog/${post.slug}`} className="hover:text-[#16423C] transition-colors">
                {post.title}
              </Link>
            </h2>

            <p className="text-sm text-[#47505B] leading-relaxed">
              {post.excerpt}
            </p>

            <div className="p-4 bg-[#FAF8F4] rounded-xl border border-[#E5DFD3] border-l-2 border-l-[#A67C37] space-y-1">
              <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[#A67C37] block">
                Key Takeaway Preview
              </span>
              <p className="text-xs text-[#14191F] italic leading-relaxed">
                &ldquo;{post.keyTakeaways[0]}&rdquo;
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16423C] hover:text-[#A67C37] transition-colors"
              >
                <span>Read Full Essay</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <span className="text-[11px] font-mono text-[#6E7782]">Authentic Reflection</span>
            </div>
          </article>
        ))}
      </div>

      {/* Future Growth Banner */}
      <div className="p-6 bg-[#F3EFE6] border border-[#E5DFD3] rounded-2xl text-xs text-[#47505B] flex items-start gap-3">
        <Sparkles className="w-4 h-4 text-[#A67C37] shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-[#14191F] block mb-0.5">
            Semester-by-Semester Journal
          </span>
          Additional essays covering Semester 2 corporate strategy simulations, summer consulting projects, and global business observations will be published here.
        </div>
      </div>
    </div>
  );
}
