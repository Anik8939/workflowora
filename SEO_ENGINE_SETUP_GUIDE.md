# WorkFlowora Autonomous SEO Engine — 3-Step Setup Guide

1. **Upload the 3 files into your `Anik8939/workflowora` repo root** (preserving folder paths):
   - `.github/workflows/workflowora-seo-engine.yml`
   - `scripts/seo_engine.py`
   - `wf9a4c7e2b8d1f603a5c9e2b4d8f1a3c.txt` (IndexNow verification key)

2. **Enable GitHub Actions Write Permission (One-Time Setup):**
   - Go to your repo **Settings → Actions → General → Workflow permissions**
   - Select **Read and write permissions** → click **Save**.

3. **Run Your First Full IndexNow Sync (Optional):**
   - Go to the **Actions** tab → click **WorkFlowora Autonomous SEO Engine** → **Run workflow**
   - Set `ping_all_urls` to `true` and click **Run workflow**.
   - Click the finished run to view your live **SEO Audit + Internal Link Graph Dashboard**.

> **AdSense Safety Guarantee:** This engine NEVER edits your `.html` files, `CNAME`, or `ads.txt`. It only keeps `sitemap.xml` synced with real Git commit dates, blocks broken SEO/AdSense mistakes before they hurt rankings, audits your internal link graph, and pings IndexNow on new/updated pages.
