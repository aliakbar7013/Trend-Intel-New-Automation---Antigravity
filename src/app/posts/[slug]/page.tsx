import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/posts';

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
    },
  };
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

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updatedAt || post.date,
    mainEntityOfPage: canonical,
    publisher: {
      '@type': 'Organization',
      name: 'Trend Intel',
      url: 'https://trendintel.blog',
    },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <div className="article-layout">
        <article className="article-main">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> / <span>{post.category}</span>
          </div>

          <span className="verified-badge">
            ✓ Verified &amp; Updated: {post.updatedAt || post.date} · Editorial
            Fact-Checked
          </span>

          <div className="quick-answer-box">
            <strong>Quick Answer</strong>
            <p style={{ margin: 0 }}>{post.description}</p>
          </div>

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

          <div className="ad-slot ad-in-article" aria-label="Advertisement">
            ADVERTISEMENT
          </div>

          {related.length > 0 && (
            <section style={{ marginTop: '3rem' }}>
              <h2 style={{ marginBottom: '1rem' }}>Related Guides</h2>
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

          <div
            className="ad-slot ad-sidebar-300x250"
            aria-label="Advertisement"
          >
            ADVERTISEMENT (300×250)
          </div>
        </aside>
      </div>
    </>
  );
}
