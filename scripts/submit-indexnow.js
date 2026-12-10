const fs = require('fs');
const path = require('path');

const HOST = 'trendintel.blog';
const DEFAULT_KEY = '4f8b9c2e1a7d3f6b0e5c8a1d4f7b2e9c';
const KEY = process.env.INDEXNOW_KEY || DEFAULT_KEY;
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const LOG_PATH = path.join(__dirname, '..', 'content', 'indexnow-log.json');

function appendLog(entry) {
  let log = [];
  if (fs.existsSync(LOG_PATH)) {
    try {
      log = JSON.parse(fs.readFileSync(LOG_PATH, 'utf8'));
    } catch {
      log = [];
    }
  }
  log.push(entry);
  fs.writeFileSync(LOG_PATH, JSON.stringify(log, null, 2), 'utf8');
}

async function submitUrls(urls) {
  const validUrls = urls.filter((u) => {
    try {
      const parsed = new URL(u);
      return parsed.protocol === 'https:' && parsed.hostname === HOST;
    } catch {
      return false;
    }
  });

  if (validUrls.length === 0) {
    console.log('IndexNow: No valid trendintel.blog URLs provided.');
    return;
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: validUrls,
  };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timeout);

    const responseBody = await res.text();
    appendLog({
      timestamp: new Date().toISOString(),
      urls: validUrls,
      httpStatus: res.status,
      responseBody: responseBody || 'OK',
    });
    console.log(`IndexNow: Submitted ${validUrls.length} URL(s) -> HTTP ${res.status}`);
  } catch (err) {
    appendLog({
      timestamp: new Date().toISOString(),
      urls: validUrls,
      httpStatus: 0,
      responseBody: err instanceof Error ? err.message : 'Request failed',
    });
    console.log('IndexNow: Ping failed or timed out (non-fatal).');
  }
}

const args = process.argv.slice(2);
submitUrls(args);
