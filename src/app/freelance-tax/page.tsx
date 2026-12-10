import type { Metadata } from 'next';
import ClusterHub from '@/components/ClusterHub';

export const metadata: Metadata = {
  title: 'Freelance Tax, 1099 Thresholds & IRS Rules (2026) | Trend Intel',
  description:
    'Verified 2026 IRS 1099-K/1099-NEC thresholds, quarterly estimated tax safe harbor rules, and self-employed deduction limits.',
  alternates: { canonical: 'https://trendintel.blog/freelance-tax' },
};

export default function FreelanceTaxHubPage() {
  return (
    <ClusterHub
      cluster="freelance-tax"
      title="Freelance Tax & IRS Thresholds (2026)"
      intro="IRS 1099 reporting thresholds, quarterly estimated tax deadlines, and self-employed retirement limits verified against .gov publications."
      calculatorHref="/tools/freelance-tax-calculator"
      calculatorLabel="Open 1099 Tax Calculator"
    />
  );
}
