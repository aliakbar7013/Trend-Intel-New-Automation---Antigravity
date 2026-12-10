'use client';

import { useState } from 'react';

export default function CdPenaltyCalculator() {
  const [principal, setPrincipal] = useState(10000);
  const [apy, setApy] = useState(4.5);
  const [penaltyDays, setPenaltyDays] = useState(90);
  const [daysHeld, setDaysHeld] = useState(60);

  const dailyRate = apy / 100 / 365;
  const interestEarned = principal * dailyRate * daysHeld;
  const penaltyAmount = principal * dailyRate * penaltyDays;
  const principalReduced = penaltyAmount > interestEarned;
  const netPayout = Math.max(0, principal + interestEarned - penaltyAmount);

  return (
    <div className="frosted-card" style={{ margin: '1.75rem 0' }}>
      <div>
        <span className="verified-badge">Interactive Tool</span>
        <h3 style={{ marginTop: '0.5rem' }}>CD Early Withdrawal Penalty Estimator</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.85rem' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>
            Deposit Principal ($)
          </label>
          <input
            type="number"
            min={0}
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value) || 0)}
            className="search-input tabular-nums"
            style={{ width: '100%' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>
            APY (%)
          </label>
          <input
            type="number"
            min={0}
            step={0.1}
            value={apy}
            onChange={(e) => setApy(Number(e.target.value) || 0)}
            className="search-input tabular-nums"
            style={{ width: '100%' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>
            Penalty Term (Days)
          </label>
          <select
            value={penaltyDays}
            onChange={(e) => setPenaltyDays(Number(e.target.value))}
            className="search-input tabular-nums"
            style={{ width: '100%' }}
          >
            {[30, 60, 90, 150, 180, 365].map((d) => (
              <option key={d} value={d}>{d} days of interest</option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>
            Actual Days Held
          </label>
          <input
            type="number"
            min={0}
            value={daysHeld}
            onChange={(e) => setDaysHeld(Number(e.target.value) || 0)}
            className="search-input tabular-nums"
            style={{ width: '100%' }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
        <div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Interest Earned</div>
          <div className="tabular-nums" style={{ fontWeight: 700, fontSize: '1.1rem' }}>${interestEarned.toFixed(2)}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Penalty Amount</div>
          <div className="tabular-nums" style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--cobalt)' }}>${penaltyAmount.toFixed(2)}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Principal Reduced?</div>
          <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{principalReduced ? 'Yes' : 'No'}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Net Payout</div>
          <div className="tabular-nums" style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--emerald-text)' }}>${netPayout.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
        </div>
      </div>
    </div>
  );
}
