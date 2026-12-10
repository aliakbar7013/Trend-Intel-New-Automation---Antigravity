import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';

interface ClusterHubProps {
  cluster: string;
  title: string;
  intro: string;
  calculatorHref?: string;
  calculatorLabel?: string;
}

const ALL_CLUSTERS = [
  { slug: 'bank-fees', label: 'Bank Fees' },
  { slug: 'credit-cards', label: 'Credit Cards' },
  { slug: 'savings-cds', label: 'Savings & CDs' },
  { slug: 'freelance-tax', label: 'Freelance Tax' },
];

export default function ClusterHub({
  cluster,
  title,
  intro,
  calculatorHref,
  calculatorLabel,
}: ClusterHubProps) {
  const posts = getAllPosts().filter((p) => p.cluster === cluster);
  const otherClusters = ALL_CLUSTERS.filter((c) => c.slug !== cluster);

  return (
    <div style={{ margin: '2rem 0 4rem' }}>
      <section className="hero-frosted" style={{ marginTop: 0 }}>
        <span className="verified-badge" style={{ marginBottom: '0.75rem' }}>
          ✓ Verified 2026 Hub
        </span>
        <h1>{title}</h1>
        <p>{intro}</p>
        {calculatorHref && calculatorLabel && (
          <div style={{ marginTop: '1.15rem' }}>
            <Link href={calculatorHref} className="btn-cobalt">
              {calculatorLabel} →
            </Link>
          </div>
        )}
      </section>

      <h2 style={{ marginBottom: '0.85rem' }}>Master Comparison Table</h2>
      {posts.length === 0 ? (
        <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
          Guides for this category are scheduled and will appear here automatically.
        </p>
      ) : (
        <div className="prose" style={{ overflowX: 'auto', marginBottom: '2.5rem' }}>
          <table>
            <thead>
              <tr>
                <th>Guide</th>
                <th>Institution / Topic</th>
                <th>Fee / Key Metric</th>
                <th>Last Verified</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.slug}>
                  <td>
                    <Link href={`/posts/${p.slug}`} style={{ color: 'var(--cobalt)', fontWeight: 600 }}>
                      {p.title}
                    </Link>
                  </td>
                  <td>{p.bankOrTag}</td>
                  <td className="tabular-nums">
                    {p.keyMetrics?.feeOrRate || 'See guide'}
                  </td>
                  <td className="tabular-nums">{p.updatedAt || p.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--muted)' }}>
          Explore Other Hubs:
        </span>
        {otherClusters.map((c) => (
          <Link key={c.slug} href={`/${c.slug}`} className="filter-pill">
            {c.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
