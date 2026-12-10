# Trend Intel Automation & Refresh Workflow

## Daily Publishing
- **Schedule:** Twice daily at 9:00 AM and 9:00 PM IST (`CRON_TZ=Asia/Kolkata 0 9,21 * * *`)
- **Queue:** `./content/topic-queue.json`
- **Log:** `./content/published-log.json`

## IndexNow Instant Indexing
After publishing or updating a post, submit its live URL to IndexNow:
```bash
node scripts/submit-indexnow.js https://trendintel.blog/posts/<slug>
```
- **Verification Key File:** `public/4f8b9c2e1a7d3f6b0e5c8a1d4f7b2e9c.txt` (served at `https://trendintel.blog/4f8b9c2e1a7d3f6b0e5c8a1d4f7b2e9c.txt`)
- **Submission Log:** `./content/indexnow-log.json`
- **Monitoring:** Check **IndexNow** in Bing Webmaster Tools to confirm URLs are received.

## 90-Day Re-Verify & Refresh Audit
Run `node scripts/check-stale-posts.js` to list any published articles whose `updatedAt` (or `date`) is older than 90 days. For each stale post:
1. Re-verify all fees, limits, and thresholds against official bank or `.gov` disclosures.
2. Update the Markdown post's `updatedAt` frontmatter and any changed figures.
3. Run `npm run build`, push to `main`, and run `node scripts/submit-indexnow.js https://trendintel.blog/posts/<slug>`.
