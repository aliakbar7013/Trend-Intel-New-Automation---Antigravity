import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'TrendIntel — Personal Finance, Credit Cards & Banking Rules',
  description:
    'Actionable breakdowns of bank fees, wire limits, credit score thresholds, tax brackets, and personal finance rules.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container site-header-inner">
            <Link href="/" className="brand">
              Trend<span>Intel</span>
            </Link>
            <span className="tagline">
              Personal Finance, Credit Cards &amp; Banking Rules
            </span>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <div className="container">
            © {new Date().getFullYear()} TrendIntel (trendintel.blog). Practical
            guides on banking rules, credit cards, and tax thresholds.
          </div>
        </footer>
      </body>
    </html>
  );
}
