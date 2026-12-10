import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Financial Disclaimer | Trend Intel',
  description:
    'Informational disclaimer for Trend Intel (trendintel.blog). Content is not licensed financial, legal, or tax advice.',
};

export default function FinancialDisclaimerPage() {
  return (
    <section className="trust-page">
      <h1>Financial Disclaimer</h1>
      <p>
        All content published on <strong>Trend Intel</strong>{' '}
        (trendintel.blog) is provided for general informational and educational
        purposes only. It does not constitute licensed financial, investment,
        legal, or tax advice.
      </p>
      <h2>Verify With Your Institution</h2>
      <p>
        Bank fee schedules, daily wire limits, credit card APRs, and IRS tax
        rules can change or vary by account tier and state. Always confirm
        current terms directly with your financial institution or a qualified
        CPA/advisor before making financial decisions.
      </p>
    </section>
  );
}
