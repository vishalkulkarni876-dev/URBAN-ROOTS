import React from 'react';
import Link from 'next/link';
import { Mail, Linkedin, Instagram, ShieldCheck, BookOpen, ArrowUpRight } from 'lucide-react';
import { personalProfile } from '@/lib/portfolio-data';

export function Footer() {
  return (
    <footer className="bg-[#102522] text-[#FAF8F4] pt-16 pb-10 border-t border-[#D4AF6A]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Editorial Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Executive Identity & Umbrella Quote */}
          <div className="md:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#17332F] border border-[#D4AF6A]/40 flex items-center justify-center font-serif text-lg font-semibold text-[#D4AF6A]">
                V
              </div>
              <div>
                <span className="font-serif text-xl font-semibold tracking-tight text-[#FAF8F4] block leading-none">
                  {personalProfile.fullName}
                </span>
                <p className="text-xs text-[#A8BDB8] font-medium mt-1">
                  {personalProfile.programme} · {personalProfile.batch}
                </p>
              </div>
            </div>

            <blockquote className="font-serif italic text-base sm:text-lg text-[#FAF8F4]/90 max-w-lg leading-relaxed border-l-2 border-[#D4AF6A] pl-4">
              &ldquo;{personalProfile.umbrellaMessage}&rdquo;
            </blockquote>

            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#A8BDB8]">
              <span className="text-[#D4AF6A] uppercase tracking-wider font-semibold">Message House</span>
              <span aria-hidden="true">·</span>
              <span>1 Umbrella Thesis</span>
              <span aria-hidden="true">·</span>
              <span>3 Pillars</span>
              <span aria-hidden="true">·</span>
              <span>The 7 Cs Standard</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${personalProfile.email}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#FAF8F4] bg-white/8 hover:bg-white/14 border border-white/12 rounded-full transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>{personalProfile.email}</span>
              </a>
              <a
                href={personalProfile.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#FAF8F4] bg-white/8 hover:bg-white/14 border border-white/12 rounded-full transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-[#A8BDB8]" />
              </a>
              <a
                href={personalProfile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#FAF8F4] bg-white/8 hover:bg-white/14 border border-white/12 rounded-full transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>Instagram</span>
                <ArrowUpRight className="w-3 h-3 text-[#A8BDB8]" />
              </a>
            </div>
          </div>

          {/* Column 2: Portfolio Directory */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#D4AF6A]">
              Portfolio Directory
            </h3>
            <ul className="space-y-2.5 text-xs text-[#C7D5D1]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home &amp; Message House
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Me (Executive Profile)
                </Link>
              </li>
              <li>
                <Link href="/journey" className="hover:text-white transition-colors">
                  MBA Journey (Semesters 1–4)
                </Link>
              </li>
              <li>
                <Link
                  href="/business-communication"
                  className="text-[#D4AF6A] font-semibold hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  <span>Business Communication (SB5111)</span>
                </Link>
              </li>
              <li>
                <Link href="/videos" className="hover:text-white transition-colors">
                  Recommended Talks &amp; Lectures
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Reflective Journal &amp; Write-ups
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Governance & Compliance */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#D4AF6A]">
              Governance &amp; Archive
            </h3>
            <ul className="space-y-2.5 text-xs text-[#C7D5D1]">
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Experiential Learning Gallery
                </Link>
              </li>
              <li>
                <Link href="/acknowledgements" className="hover:text-white transition-colors">
                  Faculty Acknowledgements
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Correspondence &amp; Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/assets/aistudio/Assignment3_Build_Your_Own_Website.docx_2897e707.pdf"
                  target="_blank"
                  className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#D4AF6A]" />
                  <span>Assignment 3 Brief (PDF)</span>
                </Link>
              </li>
            </ul>

            <div className="mt-4 p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2.5 text-[11px] text-[#A8BDB8] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#7CD4B2] shrink-0 mt-0.5" />
              <span>
                Online Safety Verified: No phone numbers, home addresses, or personal government IDs are published on this domain.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#A8BDB8] gap-3">
          <p>
            © {new Date().getFullYear()} {personalProfile.fullName} · SB5111 Business Communication · Semester 1 MBA.
          </p>
          <div className="flex items-center gap-3 font-mono text-[10px] tracking-wide">
            <span>Audience-Centred Design</span>
            <span aria-hidden="true">·</span>
            <span>Aristotle &amp; Barrett Frameworks</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#D4AF6A]">GCR Submission Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
