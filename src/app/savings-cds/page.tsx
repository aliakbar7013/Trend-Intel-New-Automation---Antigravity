import type { Metadata } from 'next';
import ClusterHub from '@/components/ClusterHub';

export const metadata: Metadata = {
  title: 'Savings & CD Early Withdrawal Penalties (2026) | Trend Intel',
  description:
    'Verified 2026 high-yield savings transfer limits, CD early withdrawal penalty formulas, and FDIC coverage rules.',
  alternates: { canonical: 'https://trendintel.blog/savings-cds' },
};

export default function SavingsCdsHubPage() {
  return (
    <ClusterHub
      cluster="savings-cds"
      title="Savings Accounts, CDs & FDIC Rules (2026)"
      intro="Exact CD early withdrawal penalty calculations, high-yield savings limits, and FDIC insurance coverage rules verified against official disclosures."
      calculatorHref="/tools/cd-penalty-calculator"
      calculatorLabel="Open CD Penalty Estimator"
    />
  );
}
