'use client';

import WireFeeCalculator from './WireFeeCalculator';
import CdPenaltyCalculator from './CdPenaltyCalculator';
import FreelanceTaxCalculator from './FreelanceTaxCalculator';

export default function ClusterCalculator({ cluster }: { cluster: string }) {
  if (cluster === 'bank-fees') return <WireFeeCalculator />;
  if (cluster === 'savings-cds') return <CdPenaltyCalculator />;
  if (cluster === 'freelance-tax') return <FreelanceTaxCalculator />;
  return null;
}
