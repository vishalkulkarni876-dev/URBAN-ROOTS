import React from 'react';
import Link from 'next/link';
import { Home, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center space-y-5">
      <span className="text-[11px] font-mono font-semibold text-[#A67C37] bg-[#F6EFE2] border border-[#E3D4B4] px-3.5 py-1 rounded-full uppercase tracking-widest">
        404 · Page Not Found
      </span>
      <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#14191F] tracking-tight">
        Requested Dossier Not Found
      </h1>
      <p className="text-sm text-[#47505B] max-w-md leading-relaxed">
        The portfolio page or resource you are looking for has been moved or does not exist.
      </p>
      <div className="pt-3 flex items-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#16423C] hover:bg-[#1E564E] text-[#FAF8F4] text-xs font-semibold rounded-full transition-colors shadow-sm"
        >
          <Home className="w-4 h-4" />
          <span>Return to Home</span>
        </Link>
        <Link
          href="/business-communication"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-white border border-[#E5DFD3] hover:border-[#A67C37] text-[#14191F] text-xs font-semibold rounded-full transition-colors"
        >
          <span>SB5111 Portfolio</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#A67C37]" />
        </Link>
      </div>
    </div>
  );
}
