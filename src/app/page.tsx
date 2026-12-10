import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="hero">
        <h1>Personal Finance, Credit Cards &amp; Banking Rules</h1>
        <p>
          Clear, verified breakdowns of specific bank fees, wire transfer
          limits, credit score thresholds, and tax brackets.
        </p>
      </section>

      <section className="post-list">
        {posts.length === 0 ? (
          <p>No articles published yet.</p>
        ) : (
          posts.map((post) => (
            <Link
              key={post.slug}
              href={`/posts/${post.slug}`}
              className="post-card"
            >
              <div className="post-meta">
                <span className="badge">{post.category}</span>
                <span>{post.date}</span>
              </div>
              <h2>{post.title}</h2>
              <p>{post.description}</p>
            </Link>
          ))
        )}
      </section>
    </>
  );
}
