import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | Trend Intel',
  description:
    'Contact Trend Intel (trendintel.blog) for editorial inquiries, fee schedule updates, or corrections.',
};

export default function ContactPage() {
  return (
    <section className="trust-page">
      <h1>Contact Trend Intel</h1>
      <p>
        Have a question, fee schedule update, or editorial inquiry for{' '}
        <strong>Trend Intel</strong>?
      </p>
      <h2>Editorial Desk</h2>
      <p>
        Email us at: <strong>editor@trendintel.blog</strong>
      </p>
      <p>
        Please include the article URL and a link to the official bank or
        government disclosure if you are reporting a fee or rule change.
      </p>
    </section>
  );
}
