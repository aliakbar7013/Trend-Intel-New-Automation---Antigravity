'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';

interface DashboardData {
  pulse: {
    activeVisitors: number;
    viewsToday: number;
    viewsDeltaPct: number;
    postsToday: number;
    totalLivePosts: number;
    tier1SharePct: number;
    botCrawlsToday: number;
  };
  chartDays: { date: string; views: number; posts: number }[];
  automation: {
    pendingCount: number;
    publishedCount: number;
    lastRunDate: string;
    postsLast7d: number;
    nextPending: { id: number; keyword: string; bank_or_tag: string; cluster: string }[];
  };
  topPages: {
    path: string;
    title: string;
    cluster: string;
    publishedDate: string;
    lastVerified: string;
    viewsToday: number;
    views7d: number;
    allTimeViews: number;
    topReferrer: string;
  }[];
  recentLog: {
    date: string;
    title: string;
    slug: string;
    cluster?: string;
    status: string;
  }[];
}

export default function AdminDashboardPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [data, setData] = useState<DashboardData | null>(null);

  const [newKeyword, setNewKeyword] = useState('');
  const [newBank, setNewBank] = useState('Chase');
  const [newCluster, setNewCluster] = useState('bank-fees');
  const [queueMsg, setQueueMsg] = useState('');

  const fetchStats = useCallback(async () => {
    const res = await fetch('/api/admin/stats', { cache: 'no-store' });
    if (res.status === 401) {
      setAuthed(false);
      return;
    }
    if (res.ok) {
      setAuthed(true);
      setData(await res.json());
    }
  }, []);

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 10000);
    return () => clearInterval(interval);
  }, [fetchStats]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      setLoginError('Invalid email or password.');
      return;
    }
    setPassword('');
    fetchStats();
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setAuthed(false);
    setData(null);
  };

  const handleAddTopic = async (e: React.FormEvent) => {
    e.preventDefault();
    setQueueMsg('');
    const res = await fetch('/api/admin/queue', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ keyword: newKeyword, bank_or_tag: newBank, cluster: newCluster }),
    });
    if (res.ok) {
      setNewKeyword('');
      setQueueMsg('✓ Added to topic-queue.json');
      fetchStats();
    }
  };

  if (authed === null) {
    return <div style={{ padding: '4rem 0', textAlign: 'center', color: 'var(--muted)' }}>Loading admin console...</div>;
  }

  if (!authed) {
    return (
      <div className="trust-page" style={{ maxWidth: '420px', margin: '4rem auto' }}>
        <span className="verified-badge" style={{ marginBottom: '0.75rem' }}>Protected</span>
        <h1>Trend Intel Admin</h1>
        <p style={{ color: 'var(--muted)' }}>Enter your <code>ADMIN_PASSWORD</code> to view real-time analytics and automation logs.</p>
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '1rem' }}>
          <input
            type="email"
            required
            placeholder="Admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="search-input"
            style={{ width: '100%' }}
          />
          <input
            type="password"
            required
            placeholder="Admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="search-input"
            style={{ width: '100%' }}
          />
          {loginError && <div style={{ color: '#dc2626', fontSize: '0.85rem' }}>{loginError}</div>}
          <button type="submit" className="btn-cobalt" style={{ justifyContent: 'center' }}>
            Sign In to Dashboard
          </button>
        </form>
      </div>
    );
  }

  if (!data) return null;

  const maxViews = Math.max(1, ...data.chartDays.map((d) => d.views));

  return (
    <div style={{ margin: '2rem 0 4rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <span className="verified-badge">● Live (10s Auto-Refresh)</span>
          <h1 style={{ marginTop: '0.4rem' }}>Trend Intel Admin &amp; Analytics</h1>
        </div>
        <button type="button" onClick={handleLogout} className="filter-pill">
          Sign Out
        </button>
      </div>

      {/* 1. Real-Time Pulse Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div className="frosted-card">
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600 }}>Active Visitors Now</div>
          <div className="tabular-nums" style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--emerald-text)' }}>
            ● {data.pulse.activeVisitors}
          </div>
        </div>
        <div className="frosted-card">
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600 }}>Views Today</div>
          <div className="tabular-nums" style={{ fontSize: '1.75rem', fontWeight: 800 }}>
            {data.pulse.viewsToday}{' '}
            <span style={{ fontSize: '0.85rem', color: data.pulse.viewsDeltaPct >= 0 ? 'var(--emerald-text)' : '#dc2626' }}>
              ({data.pulse.viewsDeltaPct >= 0 ? '+' : ''}{data.pulse.viewsDeltaPct}%)
            </span>
          </div>
        </div>
        <div className="frosted-card">
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600 }}>Posts Today / Total</div>
          <div className="tabular-nums" style={{ fontSize: '1.75rem', fontWeight: 800 }}>
            {data.pulse.postsToday} / {data.pulse.totalLivePosts}
          </div>
        </div>
        <div className="frosted-card">
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600 }}>Tier-1 Traffic Share</div>
          <div className="tabular-nums" style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--cobalt)' }}>
            {data.pulse.tier1SharePct}%
          </div>
        </div>
        <div className="frosted-card">
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600 }}>Search Bot Crawls Today</div>
          <div className="tabular-nums" style={{ fontSize: '1.75rem', fontWeight: 800 }}>
            {data.pulse.botCrawlsToday}
          </div>
        </div>
      </div>

      {/* 2. 30-Day Daily Pageviews & Posts Chart */}
      <section className="frosted-card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>Last 30 Days: Daily Pageviews &amp; Posts Published</h2>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '140px', paddingTop: '1rem' }}>
          {data.chartDays.map((d) => (
            <div
              key={d.date}
              title={`${d.date}: ${d.views} views, ${d.posts} posts`}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                height: '100%',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: `${Math.max(4, Math.round((d.views / maxViews) * 100))}%`,
                  background: d.posts > 0 ? 'var(--emerald-text)' : 'var(--cobalt)',
                  borderRadius: '3px 3px 0 0',
                  opacity: d.views === 0 ? 0.2 : 0.9,
                }}
              />
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.5rem' }}>
          <span>{data.chartDays[0]?.date}</span>
          <span>Blue = Views · Green = Day with Published Post</span>
          <span>{data.chartDays[data.chartDays.length - 1]?.date}</span>
        </div>
      </section>

      {/* 3. Automation & Topic Queue Monitor */}
      <section className="frosted-card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>Automation &amp; Topic Queue Monitor</h2>
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.9rem', marginBottom: '1rem' }}>
          <span><strong>Pending:</strong> <span className="tabular-nums">{data.automation.pendingCount}</span></span>
          <span><strong>Published:</strong> <span className="tabular-nums">{data.automation.publishedCount}</span></span>
          <span><strong>Last Run:</strong> <span className="tabular-nums">{data.automation.lastRunDate}</span></span>
          <span><strong>Last 7d Posts:</strong> <span className="tabular-nums">{data.automation.postsLast7d}</span></span>
        </div>

        <form onSubmit={handleAddTopic} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <input
            type="text"
            required
            placeholder="Add priority keyword..."
            value={newKeyword}
            onChange={(e) => setNewKeyword(e.target.value)}
            className="search-input"
            style={{ flex: '1 1 240px', background: '#ffffff' }}
          />
          <input
            type="text"
            value={newBank}
            onChange={(e) => setNewBank(e.target.value)}
            className="search-input"
            style={{ width: '140px', background: '#ffffff' }}
            placeholder="Bank/Tag"
          />
          <select
            value={newCluster}
            onChange={(e) => setNewCluster(e.target.value)}
            className="search-input"
            style={{ width: '150px', background: '#ffffff' }}
          >
            <option value="bank-fees">bank-fees</option>
            <option value="credit-cards">credit-cards</option>
            <option value="savings-cds">savings-cds</option>
            <option value="freelance-tax">freelance-tax</option>
          </select>
          <button type="submit" className="btn-cobalt">Add Keyword</button>
          {queueMsg && <span style={{ color: 'var(--emerald-text)', fontSize: '0.85rem', alignSelf: 'center' }}>{queueMsg}</span>}
        </form>

        <div className="prose" style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Next Pending Keyword</th>
                <th>Bank / Tag</th>
                <th>Cluster</th>
              </tr>
            </thead>
            <tbody>
              {data.automation.nextPending.map((t) => (
                <tr key={t.id}>
                  <td className="tabular-nums">{t.id}</td>
                  <td>{t.keyword}</td>
                  <td>{t.bank_or_tag}</td>
                  <td>{t.cluster}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Top Performing Posts & Calculators */}
      <section className="frosted-card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>Top Performing Posts &amp; Calculators</h2>
        <div className="prose" style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Article / Tool</th>
                <th>Cluster</th>
                <th>Today</th>
                <th>7d</th>
                <th>All-Time</th>
                <th>Top Referrer</th>
              </tr>
            </thead>
            <tbody>
              {data.topPages.length === 0 ? (
                <tr><td colSpan={6} style={{ color: 'var(--muted)' }}>No pageviews recorded yet.</td></tr>
              ) : (
                data.topPages.map((p) => (
                  <tr key={p.path}>
                    <td><Link href={p.path} style={{ color: 'var(--cobalt)', fontWeight: 600 }}>{p.title}</Link></td>
                    <td>{p.cluster}</td>
                    <td className="tabular-nums">{p.viewsToday}</td>
                    <td className="tabular-nums">{p.views7d}</td>
                    <td className="tabular-nums">{p.allTimeViews}</td>
                    <td>{p.topReferrer}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Recent Automated Publishing Log */}
      <section className="frosted-card">
        <h2 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>Recent Automated Publishing Log</h2>
        <div className="prose" style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Title</th>
                <th>Cluster</th>
                <th>Crawl Status</th>
              </tr>
            </thead>
            <tbody>
              {data.recentLog.map((item) => (
                <tr key={item.slug}>
                  <td className="tabular-nums">{item.date}</td>
                  <td>
                    <Link href={`/posts/${item.slug}`} style={{ color: 'var(--cobalt)', fontWeight: 600 }}>
                      {item.title}
                    </Link>
                  </td>
                  <td>{item.cluster || 'bank-fees'}</td>
                  <td><span className="verified-badge">{item.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
