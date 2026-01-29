#!/usr/bin/env node
/**
 * Update case study titles from each website's og:site_name or document.title.
 * Reads urls-batch.txt (or --file), derives slug from each URL, fetches page,
 * updates the matching case study's title in MongoDB.
 */
require("dotenv").config();
const { MongoClient } = require("mongodb");
const puppeteer = require("puppeteer");
const path = require("path");
const fs = require("fs");

const dbUrl = process.env.DB || "mongodb://127.0.0.1:27017/apprised-dashboard";
const ROOT = process.cwd();

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function slugFromUrl(u) {
  const parsed = new URL(u.startsWith("http") ? u : "https://" + u);
  const domain = parsed.hostname.replace(/^www\./, "").replace(/\./g, "-");
  return domain;
}

function getBusinessNameFromPage(page) {
  return page.evaluate(() => {
    const og = document.querySelector('meta[property="og:site_name"]');
    let raw = null;
    if (og && og.content && og.content.trim()) raw = og.content.trim();
    else {
      const t = (document.title || "").trim();
      if (!t) return null;
      raw = t;
    }
    let s = raw.replace(/\s*\|\s*.*$/, "").replace(/\s*[–—-]\s*.*$/, "").replace(/\s*•\s*.*$/, "").trim();
    if (!s) return null;
    const maxWords = 6;
    const words = s.split(/\s+/);
    if (words.length > maxWords) return words.slice(0, maxWords).join(" ");
    return s;
  });
}

async function main() {
  const args = process.argv.slice(2);
  const fileIdx = args.indexOf("--file");
  const file = fileIdx >= 0 && args[fileIdx + 1] ? args[fileIdx + 1] : path.join(ROOT, "urls-batch.txt");
  if (!fs.existsSync(file)) {
    console.error("File not found:", file);
    process.exit(1);
  }

  const lines = fs
    .readFileSync(file, "utf8")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith("#"));

  const entries = [];
  for (const line of lines) {
    const parts = line.split(/\s*\|\s*/).map((s) => s.trim());
    let u = parts[0];
    if (!u) continue;
    if (!u.startsWith("http")) u = "https://" + u;
    try {
      new URL(u);
    } catch (_) {
      continue;
    }
    const slug = slugFromUrl(u);
    entries.push({ url: u, slug });
  }

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const client = new MongoClient(dbUrl, { useUnifiedTopology: true });
  await client.connect();
  const col = client.db("apprised-dashboard").collection("casestudies");

  console.log("\n=== Update Case Study Titles ===\n");

  for (let i = 0; i < entries.length; i++) {
    const { url, slug } = entries[i];
    console.log(`[${i + 1}/${entries.length}] ${slug}`);
    try {
      const page = await browser.newPage();
      await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0");
      await page.goto(url, { waitUntil: "networkidle2", timeout: 20000 });
      const name = await getBusinessNameFromPage(page);
      await page.close();

      if (!name) {
        console.log("  No business name found, skipping.");
        continue;
      }
      if (/^\d{3}$/.test(name) || /^(forbidden|not found|error)$/i.test(name)) {
        console.log("  Got " + JSON.stringify(name) + ", using domain-based name.");
        const d = new URL(url).hostname.replace(/^www\./, "");
        const fallback = d.split(".")[0].replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
        await col.updateOne(
          { url: new RegExp("^" + slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$", "i") },
          { $set: { title: fallback } }
        );
        console.log("  ->", fallback);
        continue;
      }

      const res = await col.updateOne(
        { url: new RegExp("^" + slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$", "i") },
        { $set: { title: name } }
      );
      if (res.matchedCount) console.log("  ->", name);
      else console.log("  Case study not found for slug:", slug);
    } catch (err) {
      console.error("  Error:", err.message);
    }
  }

  await browser.close();
  await client.close();
  console.log("\nDone.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
