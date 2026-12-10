import type { Metadata } from 'next';
import Link from 'next/link';
import FreelanceTaxCalculator from '@/components/calculators/FreelanceTaxCalculator';

export const metadata: Metadata = {
  title: '1099 Freelancer Tax & Safe Harbor Calculator | Trend Intel',
  description:
    'Calculate net self-employment profit, 15.3% SE tax, and recommended quarterly estimated tax set-aside.',
  alternates: { canonical: 'https://trendintel.blog/tools/freelance-tax-calculator' },
};

export default function FreelanceTaxCalculatorPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: '1099 Freelancer Tax & Safe Harbor Calculator',
    url: 'https://trendintel.blog/tools/freelance-tax-calculator',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
  };

  return (
    <div style={{ margin: '2rem 0 4rem', maxWidth: '820px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="breadcrumbs">
        <Link href="/">Home</Link> / <Link href="/tools">Calculators</Link> / <span>1099 Tax Calculator</span>
      </div>
      <h1 style={{ marginBottom: '0.5rem' }}>1099 Freelancer Tax &amp; Safe Harbor Calculator</h1>
      <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>
        Estimate your self-employment tax, quarterly IRS set-aside, and net take-home pay.
      </p>
      <FreelanceTaxCalculator />
    </div>
  );
}
