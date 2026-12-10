# Trend Intel Automation & Refresh Workflow

## Daily Publishing
- **Schedule:** Twice daily at 9:00 AM and 9:00 PM IST (`CRON_TZ=Asia/Kolkata 0 9,21 * * *`)
- **Queue:** `./content/topic-queue.json`
- **Log:** `./content/published-log.json`

## 90-Day Re-Verify & Refresh Audit
Run `node scripts/check-stale-posts.js` to list any published articles whose `updatedAt` (or `date`) is older than 90 days. For each stale post:
1. Re-verify all fees, limits, and thresholds against official bank or `.gov` disclosures.
2. Update the Markdown post's `updatedAt` frontmatter and any changed figures.
3. Run `npm run build` and push to `main`.
