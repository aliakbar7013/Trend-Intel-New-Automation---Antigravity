import type { Metadata } from 'next';
import Link from 'next/link';
import CdPenaltyCalculator from '@/components/calculators/CdPenaltyCalculator';

export const metadata: Metadata = {
  title: 'CD Early Withdrawal Penalty Estimator | Trend Intel',
  description:
    'Estimate Certificate of Deposit (CD) early withdrawal penalties, interest earned, and net payout.',
  alternates: { canonical: 'https://trendintel.blog/tools/cd-penalty-calculator' },
};

export default function CdPenaltyCalculatorPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'CD Early Withdrawal Penalty Estimator',
    url: 'https://trendintel.blog/tools/cd-penalty-calculator',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
  };

  return (
    <div style={{ margin: '2rem 0 4rem', maxWidth: '820px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="breadcrumbs">
        <Link href="/">Home</Link> / <Link href="/tools">Calculators</Link> / <span>CD Penalty Estimator</span>
      </div>
      <h1 style={{ marginBottom: '0.5rem' }}>CD Early Withdrawal Penalty Estimator</h1>
      <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>
        Calculate whether an early CD withdrawal reduces your principal and see your net payout.
      </p>
      <CdPenaltyCalculator />
    </div>
  );
}
