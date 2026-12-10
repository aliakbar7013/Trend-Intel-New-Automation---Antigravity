import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Trend Intel',
  description:
    'Privacy Policy and cookie disclosures for Trend Intel (trendintel.blog), including Google AdSense.',
};

export default function PrivacyPolicyPage() {
  return (
    <section className="trust-page">
      <h1>Privacy Policy</h1>
      <p>
        This Privacy Policy explains how <strong>Trend Intel</strong>{' '}
        (trendintel.blog) collects and uses information when you visit our
        website.
      </p>
      <h2>Cookies &amp; Advertising (Google AdSense)</h2>
      <p>
        Third-party vendors, including Google, use cookies to serve ads based on
        a user&apos;s prior visits to this website or other websites. You may
        opt out of personalized advertising by visiting{' '}
        <a
          href="https://www.google.com/settings/ads"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--cobalt)' }}
        >
          Google Ads Settings
        </a>
        .
      </p>
      <h2>Analytics &amp; Server Logs</h2>
      <p>
        We may collect standard, non-personally-identifying browser and traffic
        metrics to maintain site performance and security.
      </p>
    </section>
  );
}
