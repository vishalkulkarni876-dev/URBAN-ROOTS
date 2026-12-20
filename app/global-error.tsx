'use client';

import React from 'react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', backgroundColor: '#FAF8F4', color: '#14191F' }}>
        <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center' }}>
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#A67C37', marginBottom: '0.5rem' }}>
            Application Recovery
          </span>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 600, margin: '0 0 0.5rem' }}>An unexpected error occurred</h2>
          <p style={{ fontSize: '0.875rem', color: '#47505B', margin: '0 0 1.5rem' }}>Please try refreshing the page.</p>
          <button
            onClick={() => reset()}
            style={{ padding: '0.625rem 1.25rem', backgroundColor: '#16423C', color: '#FAF8F4', border: 'none', borderRadius: '9999px', cursor: 'pointer', fontWeight: 600, fontSize: '0.75rem' }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
