'use client';

import { useState } from 'react';

export default function ArticleActions({ summary }: { summary: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="no-print" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
      <a href="#frequently-asked-questions-faq" className="filter-pill">
        Jump to FAQ ↓
      </a>
      <button type="button" onClick={handleCopy} className="filter-pill">
        {copied ? '✓ Copied Summary' : 'Copy Summary'}
      </button>
      <button type="button" onClick={() => window.print()} className="filter-pill">
        Print / Save PDF
      </button>
    </div>
  );
}
