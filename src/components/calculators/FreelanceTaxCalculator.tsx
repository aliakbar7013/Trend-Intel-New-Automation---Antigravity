'use client';

import { useState } from 'react';

export default function FreelanceTaxCalculator() {
  const [grossIncome, setGrossIncome] = useState(85000);
  const [expenses, setExpenses] = useState(12000);
  const [effectiveRate, setEffectiveRate] = useState(22);

  const netProfit = Math.max(0, grossIncome - expenses);
  const seTax = netProfit * 0.9235 * 0.153;
  const incomeTax = netProfit * (effectiveRate / 100);
  const totalTax = seTax + incomeTax;
  const quarterlySetAside = totalTax / 4;
  const netTakeHome = Math.max(0, netProfit - totalTax);

  return (
    <div className="frosted-card" style={{ margin: '1.75rem 0' }}>
      <div>
        <span className="verified-badge">Interactive Tool</span>
        <h3 style={{ marginTop: '0.5rem' }}>1099 Freelancer Tax &amp; Safe Harbor Calculator</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>
            Gross 1099 Income ($)
          </label>
          <input
            type="number"
            min={0}
            value={grossIncome}
            onChange={(e) => setGrossIncome(Number(e.target.value) || 0)}
            className="search-input tabular-nums"
            style={{ width: '100%' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>
            Deductible Expenses ($)
          </label>
          <input
            type="number"
            min={0}
            value={expenses}
            onChange={(e) => setExpenses(Number(e.target.value) || 0)}
            className="search-input tabular-nums"
            style={{ width: '100%' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>
            Est. Income Tax Bracket (%)
          </label>
          <input
            type="number"
            min={0}
            max={50}
            value={effectiveRate}
            onChange={(e) => setEffectiveRate(Number(e.target.value) || 0)}
            className="search-input tabular-nums"
            style={{ width: '100%' }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
        <div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Net Profit</div>
          <div className="tabular-nums" style={{ fontWeight: 700, fontSize: '1.1rem' }}>${netProfit.toLocaleString()}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Est. SE Tax (15.3%)</div>
          <div className="tabular-nums" style={{ fontWeight: 700, fontSize: '1.1rem' }}>${seTax.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Quarterly Set-Aside</div>
          <div className="tabular-nums" style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--cobalt)' }}>${quarterlySetAside.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Net Take-Home</div>
          <div className="tabular-nums" style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--emerald-text)' }}>${netTakeHome.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
        </div>
      </div>
    </div>
  );
}
