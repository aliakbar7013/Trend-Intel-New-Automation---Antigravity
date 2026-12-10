'use client';

import { useState } from 'react';

type Direction = 'dom_in' | 'dom_out' | 'intl_usd' | 'intl_fx';

const DEFAULT_FEES: Record<Direction, number> = {
  dom_in: 15,
  dom_out: 25,
  intl_usd: 40,
  intl_fx: 5,
};

export default function WireFeeCalculator() {
  const [amount, setAmount] = useState(5000);
  const [direction, setDirection] = useState<Direction>('dom_out');
  const [fxMarkup, setFxMarkup] = useState(2.5);

  const bankFee = DEFAULT_FEES[direction];
  const fxCost = direction === 'intl_fx' ? (amount * fxMarkup) / 100 : 0;
  const totalCost = bankFee + fxCost;
  const netReceived = Math.max(0, amount - totalCost);

  return (
    <div className="frosted-card" style={{ margin: '1.75rem 0' }}>
      <div>
        <span className="verified-badge">Interactive Tool</span>
        <h3 style={{ marginTop: '0.5rem' }}>Wire Transfer &amp; FX Fee Estimator</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>
            Transfer Amount (USD)
          </label>
          <input
            type="number"
            min={0}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value) || 0)}
            className="search-input tabular-nums"
            style={{ width: '100%' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>
            Direction
          </label>
          <select
            value={direction}
            onChange={(e) => setDirection(e.target.value as Direction)}
            className="search-input"
            style={{ width: '100%' }}
          >
            <option value="dom_in">Domestic Incoming ($15)</option>
            <option value="dom_out">Domestic Outgoing ($25)</option>
            <option value="intl_usd">International Outgoing USD ($40)</option>
            <option value="intl_fx">International Outgoing FX ($5 + spread)</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>
            Est. FX Markup (%)
          </label>
          <input
            type="number"
            min={0}
            step={0.1}
            value={fxMarkup}
            onChange={(e) => setFxMarkup(Number(e.target.value) || 0)}
            disabled={direction !== 'intl_fx'}
            className="search-input tabular-nums"
            style={{ width: '100%' }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
        <div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Bank Wire Fee</div>
          <div className="tabular-nums" style={{ fontWeight: 700, fontSize: '1.1rem' }}>${bankFee.toFixed(2)}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>FX Spread Cost</div>
          <div className="tabular-nums" style={{ fontWeight: 700, fontSize: '1.1rem' }}>${fxCost.toFixed(2)}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Total Transfer Cost</div>
          <div className="tabular-nums" style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--cobalt)' }}>${totalCost.toFixed(2)}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Net Received</div>
          <div className="tabular-nums" style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--emerald-text)' }}>${netReceived.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
        </div>
      </div>
    </div>
  );
}
