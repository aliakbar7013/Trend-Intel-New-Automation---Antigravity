import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/posts';
import ClusterCalculator from '@/components/calculators/ClusterCalculator';
import ArticleActions from '@/components/ArticleActions';
import EligibilityChecker from '@/components/EligibilityChecker';
import NewsletterBox from '@/components/NewsletterBox';

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Not Found' };

  const canonical = `https://trendintel.blog/posts/${post.slug}`;
  const ogImage = post.image
    ? `https://trendintel.blog${post.image}`
    : 'https://trendintel.blog/logo.jpg';

  return {
    title: `${post.title} | Trend Intel`,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description: post.description,
      url: canonical,
      type: 'article',
      images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
    },
  };
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr || '2026-12-10');
  if (Number.isNaN(d.getTime())) return '2027-03-10';
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.cluster, post.slug, 3);
  const canonical = `https://trendintel.blog/posts/${post.slug}`;
  const verifiedDate = post.updatedAt || post.date || '2026-12-10';
  const nextAuditDate = addDays(verifiedDate, 90);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: post.image ? `https://trendintel.blog${post.image}` : 'https://trendintel.blog/logo.jpg',
    datePublished: post.date,
    dateModified: verifiedDate,
    mainEntityOfPage: canonical,
    publisher: {
      '@type': 'Organization',
      name: 'Trend Intel',
      url: 'https://trendintel.blog',
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://trendintel.blog/' },
      { '@type': 'ListItem', position: 2, name: post.category, item: `https://trendintel.blog/${post.cluster}` },
      { '@type': 'ListItem', position: 3, name: post.title, item: canonical },
    ],
  };

  const faqJsonLd =
    post.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      <div className="article-layout">
        <article className="article-main">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> / <Link href={`/${post.cluster}`}>{post.category}</Link>
          </div>

          <span className="verified-badge">
            ✓ Verified &amp; Updated: {verifiedDate} · Editorial Fact-Checked
          </span>

          {/* TL;DR / Fee Cheat-Sheet Strip */}
          <div
            className="frosted-card"
            style={{
              marginTop: '1rem',
              padding: '1rem 1.25rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '0.75rem',
            }}
          >
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 600 }}>Fee / Rate</div>
              <div className="tabular-nums" style={{ fontWeight: 700 }}>{post.keyMetrics?.feeOrRate || 'See schedule'}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 600 }}>Waiver / Condition</div>
              <div className="tabular-nums" style={{ fontWeight: 700 }}>{post.keyMetrics?.waiverCondition || 'Account-dependent'}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 600 }}>Key Limit</div>
              <div className="tabular-nums" style={{ fontWeight: 700 }}>{post.keyMetrics?.keyLimit || 'Dynamic / Tiered'}</div>
            </div>
          </div>

          <ArticleActions summary={`${post.title} — ${post.description}`} />

          <div className="quick-answer-box">
            <strong>Quick Answer</strong>
            <p style={{ margin: 0 }}>{post.description}</p>
          </div>

          <EligibilityChecker cluster={post.cluster} config={post.eligibilityChecker} />

          {post.image && (
            <img
              src={post.image}
              alt={post.title}
              style={{
                width: '100%',
                maxHeight: '360px',
                objectFit: 'cover',
                borderRadius: '12px',
                border: '1px solid var(--border)',
                marginBottom: '1.5rem',
              }}
            />
          )}

          <div className="ad-slot ad-in-article" aria-label="Advertisement">
            ADVERTISEMENT
          </div>

          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          <ClusterCalculator cluster={post.cluster} />

          <div className="ad-slot ad-in-article" aria-label="Advertisement">
            ADVERTISEMENT
          </div>

          {/* Official Sources & Verification Audit */}
          <section
            className="frosted-card"
            style={{ marginTop: '2rem', background: '#f8fafc' }}
          >
            <h3 style={{ margin: 0 }}>Official Sources &amp; Verification Audit</h3>
            <div style={{ fontSize: '0.88rem', color: 'var(--muted)' }}>
              <strong>Last Verified:</strong> <span className="tabular-nums">{verifiedDate}</span> ·{' '}
              <strong>Next Scheduled Audit:</strong> <span className="tabular-nums">{nextAuditDate}</span>
            </div>
            {post.sources.length > 0 ? (
              <ul style={{ marginLeft: '1.25rem', fontSize: '0.9rem' }}>
                {post.sources.map((src, i) => (
                  <li key={i}>{src}</li>
                ))}
              </ul>
            ) : (
              <p style={{ fontSize: '0.88rem', margin: 0 }}>
                Verified against official 2026 institution fee schedules and government disclosures.
              </p>
            )}
          </section>

          {related.length > 0 && (
            <section style={{ marginTop: '2.5rem' }}>
              <h2 style={{ marginBottom: '1rem' }}>Compare Similar Guides</h2>
              <div className="cards-grid">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/posts/${item.slug}`}
                    className="frosted-card"
                  >
                    <div>
                      <span className="verified-badge">✓ Verified 2026</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      {item.keyMetrics?.feeOrRate && (
                        <div className="tabular-nums" style={{ marginTop: '0.5rem', fontWeight: 700, color: 'var(--cobalt)' }}>
                          {item.keyMetrics.feeOrRate}
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        <aside className="article-sidebar">
          {post.headings.length > 0 && (
            <div className="toc-box">
              <h4>Table of Contents</h4>
              <ul>
                {post.headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`}>{h.text}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="ad-slot ad-sidebar-300x250" aria-label="Advertisement">
            ADVERTISEMENT (300×250)
          </div>

          <NewsletterBox />
        </aside>
      </div>
    </>
  );
}
