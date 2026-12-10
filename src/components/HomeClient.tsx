'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import type { PostMeta } from '@/lib/posts';

const FILTER_PILLS = [
  'All Guides',
  'Chase',
  'Bank of America',
  'Capital One',
  'Wells Fargo',
  'Citi',
  'Ally Bank',
  'IRS Tax Limits',
];

export default function HomeClient({ posts }: { posts: PostMeta[] }) {
  const [activeFilter, setActiveFilter] = useState('All Guides');
  const [query, setQuery] = useState('');

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesPill =
        activeFilter === 'All Guides' ||
        post.bankOrTag.toLowerCase() === activeFilter.toLowerCase() ||
        post.tags.some((t) => t.toLowerCase().includes(activeFilter.toLowerCase())) ||
        post.title.toLowerCase().includes(activeFilter.toLowerCase());

      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);

      return matchesPill && matchesQuery;
    });
  }, [posts, activeFilter, query]);

  return (
    <>
      <section className="hero-frosted">
        <h1>Verified US Bank Fees &amp; Financial Rules (2026)</h1>
        <p>
          Independent, fact-checked fee schedules, wire limits, and card
          policies updated daily from official bank and IRS disclosures.
        </p>
      </section>

      <div className="ad-slot ad-header-banner" aria-label="Advertisement">
        ADVERTISEMENT
      </div>

      <div
        id="guides"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
          marginBottom: '1rem',
        }}
      >
        <div className="filter-bar" role="tablist" aria-label="Filter guides by bank or topic">
          {FILTER_PILLS.map((pill) => (
            <button
              key={pill}
              type="button"
              onClick={() => setActiveFilter(pill)}
              className={`filter-pill ${activeFilter === pill ? 'active' : ''}`}
            >
              {pill}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="search-input"
          placeholder="Search bank fees, limits..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search guides"
        />
      </div>

      <section className="cards-grid">
        {filteredPosts.length === 0 ? (
          <p style={{ color: 'var(--muted)' }}>
            No guides match &ldquo;{activeFilter}&rdquo;
            {query ? ` and "${query}"` : ''}.
          </p>
        ) : (
          filteredPosts.map((post) => (
            <article key={post.slug} className="frosted-card">
              <div>
                {post.image && (
                  <img
                    src={post.image}
                    alt={post.title}
                    style={{
                      width: '100%',
                      height: '160px',
                      objectFit: 'cover',
                      borderRadius: '8px',
                      marginBottom: '0.85rem',
                    }}
                  />
                )}
                <span className="verified-badge">✓ Verified 2026</span>
                <h3>{post.title}</h3>
                <p>{post.description}</p>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '0.5rem',
                }}
              >
                <span
                  className="tabular-nums"
                  style={{ fontSize: '0.8rem', color: 'var(--muted)' }}
                >
                  {post.updatedAt || post.date}
                </span>
                <Link href={`/posts/${post.slug}`} className="btn-cobalt">
                  Read Complete Guide →
                </Link>
              </div>
            </article>
          ))
        )}
      </section>
    </>
  );
}
