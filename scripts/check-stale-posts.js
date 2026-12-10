const fs = require('fs');
const path = require('path');

const logPath = path.join(__dirname, '..', 'content', 'published-log.json');
if (!fs.existsSync(logPath)) {
  console.log('No published-log.json found.');
  process.exit(0);
}

const log = JSON.parse(fs.readFileSync(logPath, 'utf8'));
const now = new Date();
const ninetyDaysMs = 90 * 24 * 60 * 60 * 1000;

const stale = log.filter((entry) => {
  const d = new Date(entry.updatedAt || entry.date);
  return !Number.isNaN(d.getTime()) && now - d > ninetyDaysMs;
});

if (stale.length === 0) {
  console.log('All published posts are within the 90-day verification window.');
} else {
  console.log(`Found ${stale.length} stale post(s) (>90 days old):`);
  stale.forEach((s) => console.log(`- ${s.slug} (last verified: ${s.updatedAt || s.date})`));
}
