import type { Metadata } from 'next';
import ClusterHub from '@/components/ClusterHub';

export const metadata: Metadata = {
  title: 'US Bank Fees, Wire Limits & Deposit Holds (2026) | Trend Intel',
  description:
    'Verified 2026 US bank wire transfer fees, mobile check deposit hold times, and monthly maintenance fee waivers.',
  alternates: { canonical: 'https://trendintel.blog/bank-fees' },
};

export default function BankFeesHubPage() {
  return (
    <ClusterHub
      cluster="bank-fees"
      title="US Bank Fees, Wire Limits & Deposit Rules (2026)"
      intro="Every wire fee, ACH cutoff, and mobile check deposit hold time in this hub is verified directly against official 2026 US bank consumer fee schedules."
      calculatorHref="/tools/wire-fee-calculator"
      calculatorLabel="Open Wire & FX Fee Estimator"
    />
  );
}
