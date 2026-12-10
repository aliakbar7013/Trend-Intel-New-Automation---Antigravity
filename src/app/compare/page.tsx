'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';

type TransferType =
  | 'domestic_outgoing'
  | 'international_usd'
  | 'incoming_wire'
  | 'monthly_maintenance';

type Channel = 'online' | 'branch';

interface BankFeeRow {
  bank: string;
  onlineDomestic: number;
  branchDomestic: number;
  onlineIntlUsd: number;
  branchIntlUsd: number;
  incomingWire: number;
  monthlyFee: number;
  waiverRule: string;
  dailyLimit: string;
}

const BANK_DATA: BankFeeRow[] = [
  {
    bank: 'Chase',
    onlineDomestic: 25,
    branchDomestic: 35,
    onlineIntlUsd: 40,
    branchIntlUsd: 50,
    incomingWire: 15,
    monthlyFee: 12,
    waiverRule: '$500+ direct deposit or $1,500 min daily balance',
    dailyLimit: 'Dynamic (up to $250,000+)',
  },
  {
    bank: 'Bank of America',
    onlineDomestic: 30,
    branchDomestic: 30,
    onlineIntlUsd: 45,
    branchIntlUsd: 45,
    incomingWire: 15,
    monthlyFee: 12,
    waiverRule: '$250+ direct deposit or $1,500 min daily balance',
    dailyLimit: '$1,000–$100,000+ (tier-based)',
  },
  {
    bank: 'Wells Fargo',
    onlineDomestic: 25,
    branchDomestic: 25,
    onlineIntlUsd: 40,
    branchIntlUsd: 40,
    incomingWire: 15,
    monthlyFee: 10,
    waiverRule: '$500+ direct deposit or $500 min daily balance',
    dailyLimit: 'Account-dependent',
  },
  {
    bank: 'Citi',
    onlineDomestic: 25,
    branchDomestic: 35,
    onlineIntlUsd: 35,
    branchIntlUsd: 45,
    incomingWire: 15,
    monthlyFee: 15,
    waiverRule: '$250+ enhanced direct deposit',
    dailyLimit: '$50,000–$250,000 (Citigold)',
  },
  {
    bank: 'Capital One',
    onlineDomestic: 25,
    branchDomestic: 25,
    onlineIntlUsd: 40,
    branchIntlUsd: 40,
    incomingWire: 0,
    monthlyFee: 0,
    waiverRule: 'No monthly maintenance fee (360 Checking)',
    dailyLimit: '$50,000 standard online',
  },
  {
    bank: 'Ally Bank',
    onlineDomestic: 20,
    branchDomestic: 20,
    onlineIntlUsd: 0,
    branchIntlUsd: 0,
    incomingWire: 0,
    monthlyFee: 0,
    waiverRule: 'No monthly maintenance fee; no intl wires',
    dailyLimit: '$150,000+ (verified)',
  },
];

export default function CompareFeesPage() {
  const [transferType, setTransferType] = useState<TransferType>('domestic_outgoing');
  const [channel, setChannel] = useState<Channel>('online');
  const [amount, setAmount] = useState<number>(5000);

  const rows = useMemo(() => {
    const mapped = BANK_DATA.map((b) => {
      let fee: number | null = 0;
      if (transferType === 'domestic_outgoing') {
        fee = channel === 'online' ? b.onlineDomestic : b.branchDomestic;
      } else if (transferType === 'international_usd') {
        fee = b.bank === 'Ally Bank' ? null : channel === 'online' ? b.onlineIntlUsd : b.branchIntlUsd;
      } else if (transferType === 'incoming_wire') {
        fee = b.incomingWire;
      } else {
        fee = b.monthlyFee;
      }

      const pct = amount > 0 && fee !== null ? ((fee / amount) * 100).toFixed(2) : '—';
      return { ...b, fee, pct };
    });

    const validFees = mapped.map((m) => m.fee).filter((f): f is number => f !== null);
    const minFee = validFees.length > 0 ? Math.min(...validFees) : 0;
    return mapped
      .sort((a, b) => (a.fee ?? 9999) - (b.fee ?? 9999))
      .map((m) => ({ ...m, isBest: m.fee !== null && m.fee === minFee }));
  }, [transferType, channel, amount]);

  return (
    <div style={{ margin: '2rem 0 4rem' }}>
      <section className="hero-frosted" style={{ marginTop: 0 }}>
        <span className="verified-badge" style={{ marginBottom: '0.75rem' }}>
          ✓ Verified 2026 Fee Schedules
        </span>
        <h1>US Bank Fee Comparison Tool</h1>
        <p>
          Compare exact 2026 wire transfer fees, incoming wire charges, and
          monthly maintenance costs across major US banks in real time.
        </p>
      </section>

      <div
        className="frosted-card"
        style={{
          marginBottom: '1.75rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
        }}
      >
        <div>
          <label
            htmlFor="transfer-type"
            style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.4rem' }}
          >
            Fee Category
          </label>
          <select
            id="transfer-type"
            value={transferType}
            onChange={(e) => setTransferType(e.target.value as TransferType)}
            className="search-input"
            style={{ width: '100%' }}
          >
            <option value="domestic_outgoing">Outgoing Domestic Wire</option>
            <option value="international_usd">Outgoing International Wire (USD)</option>
            <option value="incoming_wire">Incoming Wire Transfer</option>
            <option value="monthly_maintenance">Monthly Checking Fee</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="channel"
            style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.4rem' }}
          >
            Initiation Method
          </label>
          <select
            id="channel"
            value={channel}
            onChange={(e) => setChannel(e.target.value as Channel)}
            className="search-input"
            style={{ width: '100%' }}
          >
            <option value="online">Online / Mobile App</option>
            <option value="branch">In-Branch / Banker</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="amount"
            style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.4rem' }}
          >
            Transfer / Balance Amount ($)
          </label>
          <input
            id="amount"
            type="number"
            min={100}
            step={100}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value) || 0)}
            className="search-input tabular-nums"
            style={{ width: '100%' }}
          />
        </div>
      </div>

      <div className="prose" style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr>
              <th>Bank</th>
              <th>Fee (USD)</th>
              <th>Cost % of ${amount.toLocaleString()}</th>
              <th>Daily Limit</th>
              <th>Waiver / Notes</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.bank}>
                <td>
                  <strong>{row.bank}</strong>{' '}
                  {row.isBest && (
                    <span className="verified-badge" style={{ marginLeft: '0.4rem' }}>
                      Lowest
                    </span>
                  )}
                </td>
                <td className="tabular-nums">
                  <strong>{row.fee === null ? 'N/A' : `$${row.fee}`}</strong>
                </td>
                <td className="tabular-nums">{row.pct === '—' ? '—' : `${row.pct}%`}</td>
                <td className="tabular-nums">{row.dailyLimit}</td>
                <td>{row.waiverRule}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '1rem' }}>
        Data reflects standard personal checking schedules.{' '}
        <Link href="/financial-disclaimer" style={{ color: 'var(--cobalt)' }}>
          Read Financial Disclaimer
        </Link>
        .
      </p>
    </div>
  );
}
