'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';

type AdminTab =
  | 'overview'
  | 'pipeline'
  | 'queue'
  | 'history'
  | 'security'
  | 'telemetry'
  | 'adsense';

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
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [pingStatus, setPingStatus] = useState<string>('');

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

  const handleTestPing = async () => {
    setPingStatus('Checking...');
    const res = await fetch('/api/admin/stats', { cache: 'no-store' });
    setPingStatus(res.ok ? '✓ Pipeline & DB Healthy' : '✗ Check Failed');
    setTimeout(() => setPingStatus(''), 3000);
  };

  if (authed === null) {
    return (
      <div style={{ padding: '4rem 0', textAlign: 'center', color: '#64748B', background: '#FFFFFF' }}>
        Loading Master Admin...
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="trust-page" style={{ maxWidth: '420px', margin: '4rem auto', background: '#FFFFFF' }}>
        <span className="verified-badge" style={{ marginBottom: '0.75rem' }}>MASTER ADMIN</span>
        <h1>Trend Intel Console</h1>
        <p style={{ color: '#64748B' }}>
          Sign in with your admin email and <code>ADMIN_PASSWORD</code>.
        </p>
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '1rem' }}>
          <input
            type="email"
            required
            placeholder="Admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="search-input"
            style={{ width: '100%', background: '#F8FAFC' }}
          />
          <input
            type="password"
            required
            placeholder="Admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="search-input"
            style={{ width: '100%', background: '#F8FAFC' }}
          />
          {loginError && <div style={{ color: '#DC2626', fontSize: '0.85rem' }}>{loginError}</div>}
          <button type="submit" className="btn-cobalt" style={{ justifyContent: 'center' }}>
            Sign In to Master Admin
          </button>
        </form>
      </div>
    );
  }

  if (!data) return null;

  const maxViews = Math.max(1, ...data.chartDays.map((d) => d.views));
  const estRpm = 24.5;
  const estRevenueToday = ((data.pulse.viewsToday / 1000) * estRpm).toFixed(2);

  const navItemStyle = (tab: AdminTab): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    textAlign: 'left',
    padding: '0.55rem 0.75rem',
    borderRadius: '8px',
    fontSize: '0.875rem',
    fontWeight: activeTab === tab ? 600 : 500,
    background: activeTab === tab ? '#EEF2FF' : 'transparent',
    color: activeTab === tab ? '#4338CA' : '#334155',
    border: activeTab === tab ? '1px solid #C7D2FE' : '1px solid transparent',
    cursor: 'pointer',
  });

  return (
    <div
      className="admin-shell"
      style={{
        display: 'grid',
        gridTemplateColumns: '250px minmax(0, 1fr)',
        gap: '1.5rem',
        minHeight: '100vh',
        background: '#FFFFFF',
        padding: '1.25rem 0 3rem',
      }}
    >
      {/* Left Sidebar */}
      <aside
        className="admin-sidebar"
        style={{
          background: '#F8FAFC',
          border: '1px solid #E2E8F0',
          borderRadius: '14px',
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: 'fit-content',
          position: 'sticky',
          top: '1.25rem',
        }}
      >
        <div>
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <strong style={{ fontSize: '1.1rem', color: '#0F172A' }}>Trend Intel</strong>
              <span style={{ fontSize: '0.68rem', fontWeight: 700, background: '#EEF2FF', color: '#4338CA', padding: '0.15rem 0.45rem', borderRadius: '6px' }}>
                MASTER
              </span>
            </div>
            <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '0.2rem' }}>
              Auto-Blog &amp; SEO Engine
            </div>
          </div>

          <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748B', letterSpacing: '0.06em', marginBottom: '0.4rem' }}>
            OVERVIEW
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '1.25rem' }}>
            <button type="button" style={navItemStyle('overview')} onClick={() => setActiveTab('overview')}>
              <span>Master Dashboard</span>
            </button>
            <button type="button" style={navItemStyle('pipeline')} onClick={() => setActiveTab('pipeline')}>
              <span>Automation &amp; API</span>
              <span style={{ fontSize: '0.68rem', background: '#E2E8F0', padding: '0.1rem 0.35rem', borderRadius: '4px' }}>API</span>
            </button>
          </div>

          <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748B', letterSpacing: '0.06em', marginBottom: '0.4rem' }}>
            CONTENT &amp; PUBLISHING
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '1.25rem' }}>
            <button type="button" style={navItemStyle('queue')} onClick={() => setActiveTab('queue')}>
              <span>Topic Queue &amp; Logs</span>
            </button>
            <button type="button" style={navItemStyle('history')} onClick={() => setActiveTab('history')}>
              <span>Publishing History</span>
            </button>
            <button type="button" style={navItemStyle('security')} onClick={() => setActiveTab('security')}>
              <span>Security &amp; Bot Logs</span>
            </button>
          </div>

          <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748B', letterSpacing: '0.06em', marginBottom: '0.4rem' }}>
            MONETIZATION &amp; SEO
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <button type="button" style={navItemStyle('adsense')} onClick={() => setActiveTab('adsense')}>
              <span>AdSense &amp; RPM</span>
            </button>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '1rem', marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0F172A' }}>Trend Intel Admin</div>
            <div style={{ fontSize: '0.72rem', color: '#64748B' }}>admin</div>
          </div>
          <button type="button" onClick={handleLogout} className="filter-pill" style={{ fontSize: '0.75rem', padding: '0.3rem 0.65rem' }}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div style={{ minWidth: 0 }}>
        {/* Top Header Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid #E2E8F0',
            marginBottom: '1rem',
          }}
        >
          <div style={{ fontSize: '0.88rem', color: '#64748B' }}>
            Master Admin <span style={{ margin: '0 0.35rem' }}>&gt;</span>{' '}
            <strong style={{ color: '#0F172A' }}>
              {activeTab === 'overview'
                ? 'Dashboard Overview'
                : activeTab === 'pipeline'
                ? 'Automation & Pipeline Info'
                : activeTab === 'queue'
                ? 'Topic Queue & Logs'
                : activeTab === 'history'
                ? 'Publishing History'
                : activeTab === 'security'
                ? 'Security & Bot Audit Logs'
                : activeTab === 'telemetry'
                ? 'Reader & Tier-1 Telemetry'
                : 'AdSense & RPM Analytics'}
            </strong>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <span className="verified-badge"><span className="pulse-dot">●</span> Automation &amp; API: Operational</span>
            <button type="button" onClick={handleTestPing} className="btn-cobalt" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>
              Test Publish / Ping
            </button>
            {pingStatus && <span style={{ fontSize: '0.8rem', color: '#059669', fontWeight: 600 }}>{pingStatus}</span>}
            <span style={{ fontSize: '0.78rem', background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '0.35rem 0.65rem', borderRadius: '8px', color: '#334155' }}>
              DB: JSON Active
            </span>
          </div>
        </div>

        {/* Horizontal Sub-Navigation Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          <button type="button" className={`filter-pill ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
            Dashboard Overview
          </button>
          <button type="button" className={`filter-pill ${activeTab === 'pipeline' ? 'active' : ''}`} onClick={() => setActiveTab('pipeline')}>
            Automation &amp; Pipeline Info
          </button>
          <button type="button" className={`filter-pill ${activeTab === 'telemetry' ? 'active' : ''}`} onClick={() => setActiveTab('telemetry')}>
            Reader &amp; Tier-1 Telemetry
          </button>
          <button type="button" className={`filter-pill ${activeTab === 'adsense' ? 'active' : ''}`} onClick={() => setActiveTab('adsense')}>
            AdSense &amp; RPM Analytics
          </button>
        </div>

        {/* 6-Card KPI Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: '0.75rem',
            marginBottom: '1.5rem',
          }}
        >
          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '1rem', boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 600 }}>Active Viewers Now</div>
            <div className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', margin: '0.25rem 0' }}>{data.pulse.activeVisitors}</div>
            <span className="verified-badge"><span className="pulse-dot">●</span> Live</span>
          </div>

          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '1rem', boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 600 }}>Views Today</div>
            <div className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', margin: '0.25rem 0' }}>{data.pulse.viewsToday}</div>
            <span style={{ fontSize: '0.75rem', color: data.pulse.viewsDeltaPct >= 0 ? '#059669' : '#DC2626', fontWeight: 600 }}>
              ↑ {data.pulse.viewsDeltaPct}% vs yesterday
            </span>
          </div>

          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '1rem', boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 600 }}>Posts Published Today</div>
            <div className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', margin: '0.25rem 0' }}>{data.pulse.postsToday}</div>
            <span style={{ fontSize: '0.75rem', color: '#2563EB', fontWeight: 600 }}>★ Daily Run ({data.pulse.totalLivePosts} total)</span>
          </div>

          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '1rem', boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 600 }}>Pending Topics</div>
            <div className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', margin: '0.25rem 0' }}>{data.automation.pendingCount}</div>
            <span className="verified-badge">● Queue Ready</span>
          </div>

          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '1rem', boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 600 }}>Security &amp; Bot Logs</div>
            <div className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', margin: '0.25rem 0' }}>{data.pulse.botCrawlsToday}</div>
            <button type="button" onClick={() => setActiveTab('security')} style={{ background: 'none', border: 'none', color: '#2563EB', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', padding: 0 }}>
              View Logs →
            </button>
          </div>

          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '1rem', boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 600 }}>Tier-1 Traffic Share</div>
            <div className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#2563EB', margin: '0.25rem 0' }}>{data.pulse.tier1SharePct}%</div>
            <span style={{ fontSize: '0.75rem', color: '#64748B' }}>US / UK / CA / AU</span>
          </div>
        </div>

        {/* Tab-Specific Content */}
        <div key={activeTab} className="page-transition">
        {(activeTab === 'overview' || activeTab === 'history') && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
            {/* Left/Main Panel */}
            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '1.25rem', boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                <h2 style={{ fontSize: '1.05rem', margin: 0 }}>Recent Automated Publications</h2>
                <button type="button" onClick={() => setActiveTab('queue')} style={{ background: 'none', border: 'none', color: '#2563EB', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer' }}>
                  View Full Queue &amp; Add Topic →
                </button>
              </div>
              <div className="prose" style={{ overflowX: 'auto' }}>
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Article</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.recentLog.map((item) => (
                      <tr key={item.slug}>
                        <td className="tabular-nums" style={{ whiteSpace: 'nowrap' }}>{item.date}</td>
                        <td>
                          <Link href={`/posts/${item.slug}`} target="_blank" style={{ color: '#2563EB', fontWeight: 600 }}>
                            {item.title}
                          </Link>
                        </td>
                        <td><span className="verified-badge">● {item.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Panel */}
            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '1.25rem', boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)' }}>
              <h2 style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>Daily Automation &amp; Live Pulse</h2>
              <p style={{ fontSize: '0.88rem', color: '#64748B', marginBottom: '1rem' }}>
                {data.pulse.postsToday > 0
                  ? `Published ${data.pulse.postsToday} post(s) today. Last run: ${data.automation.lastRunDate}.`
                  : `Awaiting next scheduled run (9:00 AM / 9:00 PM IST). Last run: ${data.automation.lastRunDate}.`}
              </p>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '110px', paddingTop: '0.5rem' }}>
                {data.chartDays.map((d) => (
                  <div
                    key={d.date}
                    title={`${d.date}: ${d.views} views, ${d.posts} posts`}
                    style={{
                      flex: 1,
                      height: `${Math.max(6, Math.round((d.views / maxViews) * 100))}%`,
                      background: d.posts > 0 ? '#059669' : '#2563EB',
                      borderRadius: '2px 2px 0 0',
                      opacity: d.views === 0 ? 0.25 : 0.9,
                    }}
                  />
                ))}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '0.5rem' }}>
                30-Day Daily Views (Blue) &amp; Published Posts (Green)
              </div>
            </div>
          </div>
        )}

        {activeTab === 'queue' && (
          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '1.25rem', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Topic Queue &amp; Add Priority Keyword</h2>
            <form onSubmit={handleAddTopic} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <input
                type="text"
                required
                placeholder="Add priority keyword..."
                value={newKeyword}
                onChange={(e) => setNewKeyword(e.target.value)}
                className="search-input"
                style={{ flex: '1 1 240px', background: '#F8FAFC' }}
              />
              <input
                type="text"
                value={newBank}
                onChange={(e) => setNewBank(e.target.value)}
                className="search-input"
                style={{ width: '140px', background: '#F8FAFC' }}
              />
              <select
                value={newCluster}
                onChange={(e) => setNewCluster(e.target.value)}
                className="search-input"
                style={{ width: '150px', background: '#F8FAFC' }}
              >
                <option value="bank-fees">bank-fees</option>
                <option value="credit-cards">credit-cards</option>
                <option value="savings-cds">savings-cds</option>
                <option value="freelance-tax">freelance-tax</option>
              </select>
              <button type="submit" className="btn-cobalt">Add Keyword</button>
              {queueMsg && <span style={{ color: '#059669', fontSize: '0.85rem', alignSelf: 'center' }}>{queueMsg}</span>}
            </form>
            <div className="prose" style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr><th>ID</th><th>Keyword</th><th>Bank / Tag</th><th>Cluster</th></tr>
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
          </div>
        )}

        {(activeTab === 'pipeline' || activeTab === 'security' || activeTab === 'telemetry' || activeTab === 'adsense') && (
          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '1.25rem', marginBottom: '1.5rem' }}>
            {activeTab === 'pipeline' && (
              <>
                <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Automation &amp; Pipeline Info</h2>
                <ul style={{ marginLeft: '1.25rem', fontSize: '0.92rem', color: '#334155' }}>
                  <li><strong>Schedule:</strong> Twice daily at 9:00 AM &amp; 9:00 PM IST</li>
                  <li><strong>IndexNow Key:</strong> <code>4f8b9c2e1a7d3f6b0e5c8a1d4f7b2e9c</code></li>
                  <li><strong>Build Command:</strong> <code>npm run build</code></li>
                  <li><strong>Schema Health:</strong> Article, BreadcrumbList, FAQPage, WebApplication active</li>
                </ul>
              </>
            )}
            {activeTab === 'security' && (
              <>
                <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Security &amp; Bot Audit Logs</h2>
                <p style={{ fontSize: '0.9rem', color: '#64748B' }}>
                  Search bot crawls today: <strong className="tabular-nums">{data.pulse.botCrawlsToday}</strong>. `/admin` is disallowed in `robots.txt` and excluded from `sitemap.xml`.
                </p>
              </>
            )}
            {activeTab === 'telemetry' && (
              <>
                <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Top Performing Posts &amp; Calculators</h2>
                <div className="prose" style={{ overflowX: 'auto' }}>
                  <table>
                    <thead>
                      <tr><th>Page</th><th>Cluster</th><th>Today</th><th>7d</th><th>All-Time</th><th>Top Referrer</th></tr>
                    </thead>
                    <tbody>
                      {data.topPages.map((p) => (
                        <tr key={p.path}>
                          <td>{p.title}</td>
                          <td>{p.cluster}</td>
                          <td className="tabular-nums">{p.viewsToday}</td>
                          <td className="tabular-nums">{p.views7d}</td>
                          <td className="tabular-nums">{p.allTimeViews}</td>
                          <td>{p.topReferrer}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
            {activeTab === 'adsense' && (
              <>
                <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>AdSense &amp; RPM Analytics</h2>
                <p style={{ fontSize: '0.92rem', color: '#334155' }}>
                  Estimated Tier-1 RPM: <strong className="tabular-nums">${estRpm.toFixed(2)}</strong> · Est. Revenue Today: <strong className="tabular-nums" style={{ color: '#059669' }}>${estRevenueToday}</strong> · Tier-1 Share: <strong className="tabular-nums">{data.pulse.tier1SharePct}%</strong>.
                </p>
              </>
            )}
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
