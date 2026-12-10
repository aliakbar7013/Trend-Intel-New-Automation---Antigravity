import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { getAllPosts } from './posts';

const dataDir = path.join(process.cwd(), 'data');
const analyticsPath = path.join(dataDir, 'analytics.json');
const queuePath = path.join(process.cwd(), 'content', 'topic-queue.json');
const logPath = path.join(process.cwd(), 'content', 'published-log.json');

export interface PageviewRecord {
  path: string;
  title: string;
  timestamp: string;
  session_hash: string;
  referrer: string;
  device_type: 'mobile' | 'desktop';
  country_code: string;
  is_bot: boolean;
  bot_name?: string;
}

interface AnalyticsStore {
  pageviews: PageviewRecord[];
}

function readStore(): AnalyticsStore {
  if (!fs.existsSync(analyticsPath)) {
    return { pageviews: [] };
  }
  try {
    return JSON.parse(fs.readFileSync(analyticsPath, 'utf8')) as AnalyticsStore;
  } catch {
    return { pageviews: [] };
  }
}

function writeStore(store: AnalyticsStore) {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  // Keep last 50,000 events to stay lightweight
  if (store.pageviews.length > 50000) {
    store.pageviews = store.pageviews.slice(-50000);
  }
  fs.writeFileSync(analyticsPath, JSON.stringify(store), 'utf8');
}

export function detectBot(ua: string): { isBot: boolean; botName?: string } {
  const bots = ['Googlebot', 'Bingbot', 'Slurp', 'DuckDuckBot', 'Baiduspider', 'YandexBot', 'AhrefsBot', 'SemrushBot'];
  for (const b of bots) {
    if (ua.toLowerCase().includes(b.toLowerCase())) {
      return { isBot: true, botName: b };
    }
  }
  if (/bot|crawl|spider/i.test(ua)) {
    return { isBot: true, botName: 'OtherBot' };
  }
  return { isBot: false };
}

export function recordPageview(input: {
  path: string;
  title: string;
  referrer: string;
  ip: string;
  ua: string;
  countryCode: string;
}) {
  if (input.path.startsWith('/admin')) return;

  const today = new Date().toISOString().slice(0, 10);
  const session_hash = crypto
    .createHash('sha256')
    .update(`${today}:${input.ip}:${input.ua}`)
    .digest('hex')
    .slice(0, 16);

  const { isBot, botName } = detectBot(input.ua);
  const device_type: 'mobile' | 'desktop' = /mobile|android|iphone|ipad/i.test(input.ua)
    ? 'mobile'
    : 'desktop';

  let refDomain = 'direct';
  if (input.referrer) {
    try {
      refDomain = new URL(input.referrer).hostname.replace(/^www\./, '') || 'direct';
    } catch {
      refDomain = 'direct';
    }
  }

  const store = readStore();
  store.pageviews.push({
    path: input.path,
    title: input.title || input.path,
    timestamp: new Date().toISOString(),
    session_hash,
    referrer: refDomain,
    device_type,
    country_code: input.countryCode || 'Unknown',
    is_bot: isBot,
    bot_name: botName,
  });
  writeStore(store);
}

export function getDashboardStats() {
  const store = readStore();
  const now = Date.now();
  const fiveMinAgo = now - 5 * 60 * 1000;
  const todayStr = new Date().toISOString().slice(0, 10);
  const yesterdayStr = new Date(now - 86400000).toISOString().slice(0, 10);
  const sevenDaysAgo = now - 7 * 86400000;

  const humanViews = store.pageviews.filter((p) => !p.is_bot);
  const botCrawls = store.pageviews.filter((p) => p.is_bot);

  const activeSessions = new Set(
    humanViews.filter((p) => new Date(p.timestamp).getTime() >= fiveMinAgo).map((p) => p.session_hash)
  ).size;

  const viewsToday = humanViews.filter((p) => p.timestamp.startsWith(todayStr)).length;
  const viewsYesterday = humanViews.filter((p) => p.timestamp.startsWith(yesterdayStr)).length;
  const viewsDeltaPct =
    viewsYesterday === 0 ? (viewsToday > 0 ? 100 : 0) : Math.round(((viewsToday - viewsYesterday) / viewsYesterday) * 100);

  const tier1Countries = new Set(['US', 'GB', 'UK', 'CA', 'AU']);
  const tier1Count = humanViews.filter((p) => tier1Countries.has(p.country_code.toUpperCase())).length;
  const tier1SharePct = humanViews.length === 0 ? 0 : Math.round((tier1Count / humanViews.length) * 100);

  const botCrawlsToday = botCrawls.filter((p) => p.timestamp.startsWith(todayStr)).length;
  const crawledPaths = new Set(botCrawls.map((p) => p.path));

  const queue = fs.existsSync(queuePath) ? JSON.parse(fs.readFileSync(queuePath, 'utf8')) : [];
  const publishedLog = fs.existsSync(logPath) ? JSON.parse(fs.readFileSync(logPath, 'utf8')) : [];
  const allPosts = getAllPosts();

  const postsToday = publishedLog.filter((p: { date: string }) => p.date === todayStr).length;
  const postsLast7d = publishedLog.filter((p: { date: string }) => new Date(p.date).getTime() >= sevenDaysAgo).length;

  // 30-day series
  const chartDays: { date: string; views: number; posts: number }[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now - i * 86400000).toISOString().slice(0, 10);
    chartDays.push({
      date: d,
      views: humanViews.filter((p) => p.timestamp.startsWith(d)).length,
      posts: publishedLog.filter((p: { date: string }) => p.date === d).length,
    });
  }

  // Top performing posts & calculators
  const pathStats = new Map<string, { today: number; d7: number; all: number; refs: Record<string, number> }>();
  for (const v of humanViews) {
    const cur = pathStats.get(v.path) || { today: 0, d7: 0, all: 0, refs: {} };
    cur.all += 1;
    if (v.timestamp.startsWith(todayStr)) cur.today += 1;
    if (new Date(v.timestamp).getTime() >= sevenDaysAgo) cur.d7 += 1;
    cur.refs[v.referrer] = (cur.refs[v.referrer] || 0) + 1;
    pathStats.set(v.path, cur);
  }

  const topPages = Array.from(pathStats.entries())
    .map(([p, s]) => {
      const slug = p.replace(/^\/posts\//, '');
      const post = allPosts.find((ap) => ap.slug === slug);
      const topRef = Object.entries(s.refs).sort((a, b) => b[1] - a[1])[0]?.[0] || 'direct';
      return {
        path: p,
        title: post?.title || p,
        cluster: post?.cluster || (p.startsWith('/tools') || p === '/compare' ? 'calculator' : 'hub'),
        publishedDate: post?.date || '-',
        lastVerified: post?.updatedAt || post?.date || '-',
        viewsToday: s.today,
        views7d: s.d7,
        allTimeViews: s.all,
        topReferrer: topRef,
      };
    })
    .sort((a, b) => b.allTimeViews - a.allTimeViews)
    .slice(0, 15);

  const pendingTopics = queue.filter((q: { status: string }) => q.status === 'pending');
  const publishedTopicsCount = queue.filter((q: { status: string }) => q.status === 'published').length;

  const recentLog = [...publishedLog]
    .reverse()
    .slice(0, 10)
    .map((item: { date: string; title: string; slug: string; cluster?: string }) => ({
      ...item,
      status: crawledPaths.has(`/posts/${item.slug}`) ? 'Indexed / Crawled' : 'Awaiting Crawl',
    }));

  return {
    pulse: {
      activeVisitors: activeSessions,
      viewsToday,
      viewsDeltaPct,
      postsToday,
      totalLivePosts: allPosts.length,
      tier1SharePct,
      botCrawlsToday,
    },
    chartDays,
    automation: {
      pendingCount: pendingTopics.length,
      publishedCount: publishedTopicsCount,
      lastRunDate: publishedLog[publishedLog.length - 1]?.date || 'Never',
      postsLast7d,
      nextPending: pendingTopics.slice(0, 10),
    },
    topPages,
    recentLog,
  };
}
