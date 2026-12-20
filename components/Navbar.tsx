'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, BookOpen, ArrowRight } from 'lucide-react';
import { personalProfile } from '@/lib/portfolio-data';

interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'MBA Journey', href: '/journey' },
  { label: 'Business Comm', href: '/business-communication', badge: 'SB5111' },
  { label: 'Talks', href: '/videos' },
  { label: 'Journal', href: '/blog' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Acknowledgements', href: '/acknowledgements' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F4]/92 backdrop-blur-xl border-b border-[#E5DFD3] transition-all">
      {/* Subtle Top Academic Status Ribbon */}
      <div className="bg-[#102522] text-[#FAF8F4] text-[11px] py-1.5 px-4 border-b border-[#D4AF6A]/20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1">
          <div className="flex items-center gap-2.5 flex-wrap justify-center">
            <span className="inline-flex items-center gap-1.5 font-mono text-[#D4AF6A] tracking-wider uppercase text-[10px]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF6A]" />
              SB5111
            </span>
            <span className="text-[#FAF8F4]/90 font-medium">Business Communication</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span className="text-[#A8BDB8]">Assignment 3 Executive Portfolio</span>
            <span aria-hidden="true" className="hidden md:inline text-white/25">·</span>
            <span className="hidden md:inline text-[#A8BDB8] font-mono text-[10px]">VishalKKSagar_Assignment3</span>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-mono text-[#A8BDB8]">
            <span>Due: 26 Oct 2026</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span className="text-[#7CD4B2] font-medium">GCR Public Link Ready</span>
          </div>
        </div>
      </div>

      {/* Main Editorial Masthead */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Monogram & Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none shrink-0"
          aria-label="VISHAL K K SAGAR — MBA Portfolio Home"
        >
          <div className="w-10 h-10 rounded-lg bg-[#16423C] text-[#FAF8F4] border border-[#D4AF6A]/40 flex items-center justify-center font-serif text-lg font-semibold tracking-tight shadow-xs group-hover:bg-[#1E564E] transition-colors">
            V
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#14191F] group-hover:text-[#16423C] transition-colors leading-none">
              {personalProfile.fullName}
            </span>
            <span className="text-[11px] text-[#6E7782] font-medium tracking-wide mt-1">
              MBA Candidate · Batch 2026–2028
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Main Navigation">
          {navItems.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-2 text-[13px] font-medium transition-colors rounded-md whitespace-nowrap ${
                  isActive
                    ? 'text-[#16423C] font-semibold'
                    : 'text-[#47505B] hover:text-[#14191F] hover:bg-[#F3EFE6]/70'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-1.5 px-1.5 py-0.5 text-[9px] font-mono font-semibold text-[#A67C37] bg-[#F6EFE2] border border-[#E3D4B4] rounded uppercase tracking-wider">
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <span
                    className="absolute bottom-0.5 left-3 right-3 h-[2px] bg-[#A67C37] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Primary CTA */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <Link
            href="/business-communication#assignments"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#FAF8F4] bg-[#16423C] hover:bg-[#1E564E] border border-[#D4AF6A]/30 rounded-full transition-all shadow-xs"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#D4AF6A]" />
            <span>Assignments</span>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2 text-[#14191F] hover:text-[#16423C] rounded-lg hover:bg-[#F3EFE6] focus:outline-none transition-colors"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-[#E5DFD3] bg-[#FAF8F4] px-4 pt-3 pb-6 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navItems.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#16423C]/8 text-[#16423C] font-semibold border-l-2 border-[#A67C37]'
                      : 'text-[#14191F] hover:bg-[#F3EFE6]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-mono font-semibold text-[#A67C37] bg-[#F6EFE2] px-2 py-0.5 rounded border border-[#E3D4B4]">
                      {item.badge} · 30%
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 pt-4 border-t border-[#E5DFD3]">
            <Link
              href="/business-communication"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-[#16423C] text-[#FAF8F4] text-xs font-semibold rounded-full"
            >
              <span>Explore SB5111 Coursework</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D4AF6A]" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
