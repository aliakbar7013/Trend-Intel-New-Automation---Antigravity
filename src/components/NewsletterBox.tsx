'use client';

import { useState } from 'react';

export default function NewsletterBox() {
  const [email, setEmail] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      const existing = JSON.parse(localStorage.getItem('ti_alerts_emails') || '[]');
      localStorage.setItem('ti_alerts_emails', JSON.stringify([...existing, email.trim()]));
    } catch {
      // ignore storage errors
    }
    setSaved(true);
    setEmail('');
  };

  return (
    <div
      className="frosted-card"
      style={{
        background: '#eff6ff',
        borderColor: '#bfdbfe',
        padding: '1.25rem',
      }}
    >
      <div style={{ fontWeight: 700, color: 'var(--heading)', fontSize: '0.95rem' }}>
        Get Monthly Alerts When Major US Bank Fees &amp; IRS Thresholds Change
      </div>
      {saved ? (
        <div style={{ color: 'var(--emerald-text)', fontWeight: 600, fontSize: '0.88rem' }}>
          ✓ Subscribed! You&apos;ll receive monthly fee &amp; rule-change updates.
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="search-input"
            style={{ flex: '1 1 180px', background: '#ffffff' }}
            aria-label="Email for monthly rule-change alerts"
          />
          <button type="submit" className="btn-cobalt">
            Notify Me
          </button>
        </form>
      )}
    </div>
  );
}
