import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Financial Calculators & Fee Estimators | Trend Intel',
  description:
    'Free, instant US bank wire fee, CD early withdrawal penalty, and 1099 freelancer tax calculators.',
};

const TOOLS = [
  {
    title: 'Wire Transfer & FX Fee Estimator',
    href: '/tools/wire-fee-calculator',
    desc: 'Calculate domestic/international wire fees, FX spread costs, and net recipient payout.',
    badge: 'Bank Fees',
  },
  {
    title: 'CD Early Withdrawal Penalty Estimator',
    href: '/tools/cd-penalty-calculator',
    desc: 'Estimate interest earned, early withdrawal penalty days, and net CD payout.',
    badge: 'Savings & CDs',
  },
  {
    title: '1099 Freelancer Tax & Safe Harbor Calculator',
    href: '/tools/freelance-tax-calculator',
    desc: 'Compute net profit, 15.3% self-employment tax, and quarterly estimated tax set-aside.',
    badge: 'Freelance Tax',
  },
];

export default function ToolsDirectoryPage() {
  return (
    <div style={{ margin: '2rem 0 4rem' }}>
      <section className="hero-frosted" style={{ marginTop: 0 }}>
        <span className="verified-badge" style={{ marginBottom: '0.75rem' }}>
          ✓ Zero-Signup Interactive Tools
        </span>
        <h1>US Banking &amp; Tax Calculators</h1>
        <p>
          Instant, client-side estimators built to help you calculate wire
          fees, CD penalties, and 1099 quarterly tax set-asides.
        </p>
      </section>

      <div className="cards-grid">
        {TOOLS.map((tool) => (
          <article key={tool.href} className="frosted-card">
            <div>
              <span className="verified-badge">{tool.badge}</span>
              <h3>{tool.title}</h3>
              <p>{tool.desc}</p>
            </div>
            <Link href={tool.href} className="btn-cobalt" style={{ alignSelf: 'flex-start' }}>
              Open Calculator →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
