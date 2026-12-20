import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { blogPostsData, personalProfile } from '@/lib/portfolio-data';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPostsData.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPostsData.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto space-y-10">
      <div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16423C] hover:text-[#A67C37] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Essays</span>
        </Link>
      </div>

      {/* Article Masthead */}
      <header className="border-b border-[#E5DFD3] pb-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#6E7782]">
          <span className="font-semibold text-[#A67C37] uppercase tracking-widest">
            {post.category}
          </span>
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

        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-[#14191F] tracking-tight leading-[1.12]">
          {post.title}
        </h1>

        <p className="font-serif italic text-base sm:text-lg text-[#47505B] leading-relaxed">
          {post.excerpt}
        </p>

        <div className="pt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6E7782] border-t border-[#E5DFD3]/70">
          <span>By {personalProfile.fullName} · Semester 1 MBA</span>
          <span>SB5111 Business Communication</span>
        </div>
      </header>

      {/* Core Takeaways Callout */}
      <div className="p-6 bg-[#F3EFE6] border border-[#E5DFD3] border-l-4 border-l-[#A67C37] rounded-2xl space-y-3">
        <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#16423C] uppercase tracking-widest">
          <CheckCircle2 className="w-4 h-4 text-[#A67C37]" />
          <span>Core Takeaways for Leaders</span>
        </div>
        <ul className="space-y-2.5 text-xs sm:text-sm text-[#14191F]">
          {post.keyTakeaways.map((t, i) => (
            <li key={i} className="flex items-start gap-2.5 leading-relaxed">
              <span className="font-mono font-semibold text-[#A67C37] text-xs mt-0.5">0{i + 1}.</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Prose */}
      <div className="space-y-6 text-[15px] sm:text-base text-[#2D3540] leading-[1.8] font-normal">
        {post.body.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {/* Author Card */}
      <div className="border border-[#E5DFD3] mt-12 bg-white p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="space-y-1 text-center sm:text-left">
          <span className="font-serif text-lg font-semibold text-[#14191F] block">
            {personalProfile.fullName}
          </span>
          <p className="text-xs font-mono text-[#6E7782]">
            {personalProfile.programme} · {personalProfile.batch} · SB5111
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#16423C] hover:bg-[#1E564E] text-[#FAF8F4] text-xs font-semibold rounded-full transition-colors"
          >
            <span>Contact Author</span>
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F3EFE6] hover:bg-[#E5DFD3] text-[#14191F] text-xs font-semibold rounded-full transition-colors"
          >
            <span>All Articles</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
