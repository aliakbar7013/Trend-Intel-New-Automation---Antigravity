import type { Metadata } from 'next';
import Link from 'next/link';
import WireFeeCalculator from '@/components/calculators/WireFeeCalculator';

export const metadata: Metadata = {
  title: 'Wire Transfer & FX Fee Estimator | Trend Intel',
  description:
    'Calculate US domestic and international bank wire transfer fees, FX spread costs, and net recipient payout.',
  alternates: { canonical: 'https://trendintel.blog/tools/wire-fee-calculator' },
};

export default function WireFeeCalculatorPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Wire Transfer & FX Fee Estimator',
    url: 'https://trendintel.blog/tools/wire-fee-calculator',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
  };

  return (
    <div style={{ margin: '2rem 0 4rem', maxWidth: '820px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="breadcrumbs">
        <Link href="/">Home</Link> / <Link href="/tools">Calculators</Link> / <span>Wire Fee Estimator</span>
      </div>
      <h1 style={{ marginBottom: '0.5rem' }}>Wire Transfer &amp; FX Fee Estimator</h1>
      <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>
        Estimate your total bank wire fee, foreign exchange markup, and net amount received.
      </p>
      <WireFeeCalculator />
    </div>
  );
}
