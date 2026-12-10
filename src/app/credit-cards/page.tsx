import type { Metadata } from 'next';
import ClusterHub from '@/components/ClusterHub';

export const metadata: Metadata = {
  title: 'Credit Card Rules, Foreign & Balance Transfer Fees (2026) | Trend Intel',
  description:
    'Verified 2026 credit card foreign transaction fees, authorized user rules, and balance transfer terms.',
  alternates: { canonical: 'https://trendintel.blog/credit-cards' },
};

export default function CreditCardsHubPage() {
  return (
    <ClusterHub
      cluster="credit-cards"
      title="Credit Card Rules & Fee Schedules (2026)"
      intro="Fact-checked breakdowns of foreign transaction fees, authorized user charges, balance transfer math, and issuer approval rules."
    />
  );
}
