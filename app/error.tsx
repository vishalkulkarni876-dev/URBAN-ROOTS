'use client';

import React from 'react';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[55vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
      <span className="text-[11px] font-mono uppercase tracking-widest text-[#A67C37]">
        Display Interrupted
      </span>
      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14191F]">
        Something went wrong
      </h2>
      <p className="text-xs text-[#6E7782]">
        A client-side error occurred while rendering this page.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="px-5 py-2.5 bg-[#16423C] hover:bg-[#1E564E] text-[#FAF8F4] text-xs font-semibold rounded-full transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
