#!/usr/bin/env node
/**
 * Capture desktop + mobile screenshots (animation-wait) and update existing case studies.
 * Usage: node update-case-study-screens.js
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

const JOBS = [
  { url: "https://gimmegolftap.com", slug: "gimmegolftap-com", dbSlugs: ["gimmegolftap-com"] },
  { url: "https://mane22salon.com", slug: "mane22salon-com", dbSlugs: ["mane22salon-com"] },
  { url: "https://empireexcavatingandseptic.com", slug: "empireexcavatingandseptic-com", dbSlugs: ["empireexcavatingandseptic-com"] },
  { url: "https://newmannation.com", slug: "newmannation-com", dbSlugs: ["newmannation-com"] },
  { url: "https://asphaltservicesme.com", slug: "asphaltservicesme-com", dbSlugs: ["asphaltservicesme-com"] },
  { url: "https://freshwallpaint.com", slug: "fresh-wall-paint", dbSlugs: ["fresh-wall-paint", "freshwallpaint"] },
  { url: "https://upstatesteel.com", slug: "upstate-steel", dbSlugs: ["upstate-steel"] },
  { url: "https://buffaloautoskins.com", slug: "buffalo-auto-skins", dbSlugs: ["buffalo-auto-skins"] },
];

async function main() {
  if (!fs.existsSync(SCREENS_DIR)) {
    fs.mkdirSync(SCREENS_DIR, { recursive: true });
  }

  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const client = new MongoClient(dbUrl, { useUnifiedTopology: true });
  await client.connect();
  const col = client.db("apprised-dashboard").collection("casestudies");

  console.log("\n=== Update Case Study Screens (animation-wait) ===\n");

  for (const job of JOBS) {
    console.log(`[${job.url}] -> slug: ${job.slug}`);
    try {
      const page = await browser.newPage();
      await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0");
      await page.setExtraHTTPHeaders({ "Accept-Language": "en-US,en;q=0.9" });
      await page.goto(job.url, { waitUntil: "networkidle2", timeout: 30000 });

      const paths = await captureScreenshotsWithAnimationWait(page, job.slug, SCREENS_DIR);
      await page.close();

      console.log("  Desktop:", paths.fullpagedesktop);
      console.log("  Mobile:", paths.fullpagemobile);

      for (const dbSlug of job.dbSlugs) {
        const r = await col.updateOne(
          { url: dbSlug },
          { $set: { fullpagedesktop: paths.fullpagedesktop, fullpagemobile: paths.fullpagemobile } }
        );
        if (r.matchedCount) {
          console.log("  Updated DB case study: url =", dbSlug);
        }
      }
    } catch (err) {
      console.error("  Error:", err.message);
    }
    console.log("");
  }

  await browser.close();
  await client.close();
  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
