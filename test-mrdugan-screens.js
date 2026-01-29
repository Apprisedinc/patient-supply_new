#!/usr/bin/env node
/**
 * Test animation-aware screenshots on mrdugan.net.
 * Captures desktop + mobile with longer waits and scroll-through, then updates
 * case study (mrdugan and mrdugan-net) in MongoDB.
 */
require("dotenv").config();
const { MongoClient } = require("mongodb");
const puppeteer = require("puppeteer");
const path = require("path");
const fs = require("fs");

const { captureScreenshotsWithAnimationWait } = require("./lib/screenshot-with-animation-wait");

const dbUrl = process.env.DB || "mongodb://127.0.0.1:27017/apprised-dashboard";
const ROOT = process.cwd();
const SCREENS_DIR = path.join(ROOT, "images", "screens");

const URL = "https://mrdugan.net";
const SLUG = "mrdugan";
const DB_SLUGS = ["mrdugan", "mrdugan-net"];

async function main() {
  if (!fs.existsSync(SCREENS_DIR)) {
    fs.mkdirSync(SCREENS_DIR, { recursive: true });
  }

  console.log("\n=== Test animation-aware screenshots: Mr. Dugan ===\n");
  console.log("  Waiting for animations + scroll-through (this may take ~30–60s)...\n");

  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();
    await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0");
    await page.setExtraHTTPHeaders({ "Accept-Language": "en-US,en;q=0.9" });
    await page.goto(URL, { waitUntil: "networkidle2", timeout: 30000 });

    const paths = await captureScreenshotsWithAnimationWait(page, SLUG, SCREENS_DIR);
    await page.close();

    console.log("  Desktop:", paths.fullpagedesktop);
    console.log("  Mobile:", paths.fullpagemobile);

    const client = new MongoClient(dbUrl, { useUnifiedTopology: true });
    await client.connect();
    const col = client.db("apprised-dashboard").collection("casestudies");

    for (const dbSlug of DB_SLUGS) {
      const r = await col.updateOne(
        { url: dbSlug },
        { $set: { fullpagedesktop: paths.fullpagedesktop, fullpagemobile: paths.fullpagemobile } }
      );
      if (r.matchedCount) console.log("  Updated DB:", dbSlug);
    }
    await client.close();
  } finally {
    await browser.close();
  }

  console.log("\nDone. Check /portfolio/mrdugan or /case-studies.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
