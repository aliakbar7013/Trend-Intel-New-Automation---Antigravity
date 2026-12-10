import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us & Editorial Methodology | Trend Intel',
  description:
    'Learn how Trend Intel verifies US bank fee schedules, wire transfer limits, credit card terms, and IRS tax thresholds.',
};

export default function AboutPage() {
  return (
    <section className="trust-page">
      <h1>About Trend Intel</h1>
      <p>
        <strong>Trend Intel</strong> (trendintel.blog) is an independent
        personal finance and banking research publication focused on exact,
        verifiable US bank fees, wire transfer limits, credit card rules,
        savings/CD penalties, and freelancer tax thresholds.
      </p>
      <h2>Editorial Methodology</h2>
      <p>
        Every figure published on Trend Intel—including domestic and
        international wire fees, mobile check deposit hold times, overdraft
        grace periods, and IRS safe harbor thresholds—is verified directly
        against official bank consumer fee schedules, cardholder agreements, or
        government (<code>.gov</code>) publications.
      </p>
      <p>
        Each guide displays a visible verification date above the article so
        readers know when the underlying fee schedule was last checked.
      </p>
    </section>
  );
}
