import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import AnalyticsBeacon from '@/components/AnalyticsBeacon';
import PageTransition from '@/components/PageTransition';
import ScrollReveal from '@/components/ScrollReveal';
import PublicChrome from '@/components/PublicChrome';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['600', '700', '800'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://trendintel.blog'),
  title: 'Trend Intel | Verified US Bank Fees & Financial Rules (2026)',
  description:
    'Independent, fact-checked US bank fee schedules, wire transfer limits, credit card rules, and IRS tax thresholds updated from official disclosures.',
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <body>
        <AnalyticsBeacon />
        <ScrollReveal />
        <PublicChrome>
          <header className="site-header">
          <div className="container site-header-inner">
            <Link href="/" className="brand">
              <img
                src="/logo.jpg"
                alt="Trend Intel"
                width={32}
                height={32}
                style={{ borderRadius: '6px', objectFit: 'cover' }}
              />
              Trend <span>Intel</span>
            </Link>

            <nav className="nav-links" aria-label="Primary Navigation">
              <Link href="/bank-fees">Bank Fees</Link>
              <Link href="/credit-cards">Credit Cards</Link>
              <Link href="/savings-cds">Savings &amp; CDs</Link>
              <Link href="/freelance-tax">Freelance Tax</Link>
              <Link href="/tools">Calculators</Link>
              <Link href="/editorial-policy">Editorial Policy</Link>
              <Link href="/about">About</Link>
            </nav>

            <div className="header-actions">
              <Link href="/compare" className="btn-cobalt">
                Compare Fees
              </Link>
            </div>
          </div>
        </header>
        </PublicChrome>

        <main className="container">
          <PageTransition>{children}</PageTransition>
        </main>

        <PublicChrome>
          <footer className="site-footer">
          <div className="container footer-inner">
            <div>
              <strong>Trend Intel</strong> (trendintel.blog) — Independent US
              Banking &amp; Personal Finance Research.
            </div>
            <div className="footer-links">
              <Link href="/about">About</Link>
              <Link href="/editorial-policy">Editorial Policy</Link>
              <Link href="/financial-disclaimer">Financial Disclaimer</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </footer>
        </PublicChrome>
      </body>
    </html>
  );
}
