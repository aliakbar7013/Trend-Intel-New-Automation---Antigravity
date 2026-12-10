import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Editorial Policy | Trend Intel',
  description:
    'Fact-checking, primary source citation, and update frequency standards at Trend Intel.',
};

export default function EditorialPolicyPage() {
  return (
    <section className="trust-page">
      <h1>Editorial Policy</h1>
      <p>
        <strong>Trend Intel</strong> follows strict Your Money or Your Life
        (YMYL) accuracy standards. We do not publish estimated fees, guessed
        credit score cutoffs, or unverified tax figures.
      </p>
      <h2>Source Citation &amp; Updates</h2>
      <ul>
        <li>
          <strong>Primary Sources First:</strong> Data is cross-checked against
          official bank fee schedules, issuer disclosures, FDIC rules, and IRS
          publications.
        </li>
        <li>
          <strong>Transparent Dating:</strong> Every guide carries a{' '}
          <code>Verified &amp; Updated</code> timestamp.
        </li>
        <li>
          <strong>Corrections:</strong> If an institution updates a fee or
          limit, we revise the affected guide promptly.
        </li>
      </ul>
    </section>
  );
}
