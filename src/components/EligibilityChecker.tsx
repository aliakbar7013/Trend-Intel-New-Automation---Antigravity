'use client';

import { useState } from 'react';
import type { EligibilityCheckerConfig } from '@/lib/posts';

const CLUSTER_PRESETS: Record<string, EligibilityCheckerConfig> = {
  'bank-fees': {
    title: '3-Click Fee Waiver & Rule Eligibility Checker',
    steps: [
      { label: '1. Select Your Account Tier', options: ['Standard Checking', 'Premier / Sapphire', 'Private Client'] },
      { label: '2. Select Wire Direction', options: ['Incoming Wire', 'Online Domestic Outgoing', 'In-Branch / International'] },
      { label: '3. Select Balance Tier', options: ['Under $5,000', '$5,000 – $24,999', '$25,000+'] },
    ],
    rules: [
      {
        match: ['Private Client', '*', '*'],
        status: 'Waived ($0)',
        tone: 'emerald',
        summary: 'Private Client relationship tiers typically receive $0 incoming and outgoing wire transfers. Verify your current relationship disclosure before sending.',
      },
      {
        match: ['Premier / Sapphire', 'Incoming Wire', '*'],
        status: 'Waived ($0)',
        tone: 'emerald',
        summary: 'Premier checking tiers generally waive incoming wire fees. Outgoing wires may still incur standard fees depending on your monthly balance.',
      },
      {
        match: ['*', 'Online Domestic Outgoing', '*'],
        status: 'Reduced Fee ($25)',
        tone: 'cobalt',
        summary: 'Initiating a domestic wire online or via mobile app saves $10 compared to in-branch banker assistance. Consider ACH if the transfer is not urgent.',
      },
      {
        default: true,
        status: 'Standard Fee Applies ($25–$50)',
        tone: 'amber',
        summary: 'Standard checking accounts incur $25–$35 for domestic wires and $40–$50 for international USD wires. Using online self-service avoids the in-branch surcharge.',
      },
    ],
  },
  'credit-cards': {
    title: '3-Click Card Fee & Eligibility Checker',
    steps: [
      { label: '1. Card Tier', options: ['No-Annual-Fee Card', 'Mid-Tier Travel Card', 'Premium Travel Card'] },
      { label: '2. Transaction Type', options: ['Foreign Purchase', 'Balance Transfer', 'Cash Advance'] },
      { label: '3. Payment Timing', options: ['Paid in Full', 'Promotional 0% APR', 'Carrying Balance'] },
    ],
    rules: [
      {
        match: ['Premium Travel Card', 'Foreign Purchase', '*'],
        status: 'Waived ($0 FX Fee)',
        tone: 'emerald',
        summary: 'Premium travel cards charge $0 foreign transaction fees on international purchases. Always pay in the local currency to avoid dynamic currency conversion.',
      },
      {
        default: true,
        status: 'Standard Fee Applies (3%–5%)',
        tone: 'amber',
        summary: 'Most balance transfers and cash advances carry a 3%–5% fee ($5–$10 minimum). Cash advances also accrue interest immediately with no grace period.',
      },
    ],
  },
  'savings-cds': {
    title: '3-Click CD & Savings Penalty Checker',
    steps: [
      { label: '1. Account Type', options: ['High-Yield Savings', 'No-Penalty CD', 'Standard Term CD'] },
      { label: '2. Withdrawal Timing', options: ['After Maturity', 'Within 60 Days', 'Mid-Term Early'] },
      { label: '3. Deposit Size', options: ['Under $10,000', '$10,000 – $49,999', '$50,000+'] },
    ],
    rules: [
      {
        match: ['No-Penalty CD', '*', '*'],
        status: 'Waived ($0 Penalty)',
        tone: 'emerald',
        summary: 'No-Penalty CDs allow full balance withdrawal after the initial 6-day funding period with $0 early withdrawal penalty.',
      },
      {
        default: true,
        status: 'Penalty Applies (60–180 Days Interest)',
        tone: 'amber',
        summary: 'Standard term CDs charge 60 to 180 days of simple interest for early withdrawals. If accrued interest is less than the penalty, principal may be reduced.',
      },
    ],
  },
  'freelance-tax': {
    title: '3-Click 1099 & Safe Harbor Checker',
    steps: [
      { label: '1. Filing Status', options: ['Single', 'Married Filing Jointly', 'Head of Household'] },
      { label: '2. Net 1099 Income', options: ['Under $400', '$400 – $50,000', '$50,000+'] },
      { label: '3. Prior-Year Tax Paid', options: ['100%+ of Prior Tax', '90%+ of Current Tax', 'Underpaid'] },
    ],
    rules: [
      {
        match: ['*', 'Under $400', '*'],
        status: 'Exempt from SE Tax ($0)',
        tone: 'emerald',
        summary: 'Net self-employment earnings under $400 are exempt from the 15.3% self-employment tax, though you may still need to report income if filing a return.',
      },
      {
        default: true,
        status: 'Quarterly Estimated Tax Required',
        tone: 'amber',
        summary: 'If you expect to owe $1,000+ in federal tax, make quarterly estimated payments (Form 1040-ES) to avoid IRS underpayment penalties.',
      },
    ],
  },
};

export default function EligibilityChecker({
  cluster,
  config,
}: {
  cluster: string;
  config?: EligibilityCheckerConfig;
}) {
  const activeConfig = config || CLUSTER_PRESETS[cluster] || CLUSTER_PRESETS['bank-fees'];
  const [selections, setSelections] = useState<(string | null)[]>([null, null, null]);

  const handleSelect = (stepIdx: number, option: string) => {
    const next = [...selections];
    next[stepIdx] = option;
    setSelections(next);

    if (next.every(Boolean)) {
      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          path: window.location.pathname,
          title: 'checker_completions',
          referrer: '',
        }),
      }).catch(() => {});
    }
  };

  const allSelected = selections.every(Boolean);
  let matchedRule = activeConfig.rules.find((r) => r.default) || activeConfig.rules[activeConfig.rules.length - 1];

  if (allSelected) {
    const exact = activeConfig.rules.find(
      (r) =>
        r.match &&
        r.match.length === 3 &&
        r.match.every((m, i) => m === '*' || m === selections[i])
    );
    if (exact) matchedRule = exact;
  }

  const badgeStyle =
    matchedRule.tone === 'emerald'
      ? { background: '#ECFDF5', color: '#059669' }
      : matchedRule.tone === 'cobalt'
      ? { background: '#EFF6FF', color: '#2563EB' }
      : { background: '#FFFBEB', color: '#B45309' };

  return (
    <section
      className="frosted-card no-print"
      style={{ margin: '1.5rem 0', background: '#F8FAFC' }}
      aria-label="3-Click Eligibility Checker"
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{activeConfig.title}</h3>
        {allSelected && (
          <button
            type="button"
            className="filter-pill"
            onClick={() => setSelections([null, null, null])}
          >
            Reset Check
          </button>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginTop: '0.5rem' }}>
        {activeConfig.steps.map((step, idx) => (
          <div key={step.label}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--heading)', marginBottom: '0.4rem' }}>
              {step.label}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {step.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleSelect(idx, opt)}
                  className={`filter-pill ${selections[idx] === opt ? 'active' : ''}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {allSelected && (
        <div
          style={{
            marginTop: '0.75rem',
            padding: '1rem 1.15rem',
            background: '#FFFFFF',
            border: '1px solid var(--border)',
            borderRadius: '10px',
          }}
        >
          <span
            className="verified-badge tabular-nums"
            style={{ ...badgeStyle, marginBottom: '0.5rem' }}
          >
            {matchedRule.status}
          </span>
          <p style={{ margin: 0, fontSize: '0.92rem' }}>{matchedRule.summary}</p>
        </div>
      )}
    </section>
  );
}
