#!/usr/bin/env node
/**
 * Extract Case Study – logo, desktop & mobile screenshots from a website URL.
 * Saves assets to images/work and images/screens, then adds a case study to MongoDB.
 *
 * Usage:
 *   node extract-case-study.js <website-url> [--title "Client Name"] [--slug my-slug]
 *   node extract-case-study.js --file urls.txt
 *
 * Batch file (urls.txt): one per line. Optional format: url | title | slug
 *   https://client1.com
 *   https://client2.com | Client Two | client-two
 *
 * Examples:
 *   node extract-case-study.js https://example.com
 *   node extract-case-study.js https://acme.com --title "Acme Corp"
 *   node extract-case-study.js --file my-websites.txt
 */

require("dotenv").config();
const { MongoClient } = require("mongodb");
const puppeteer = require("puppeteer");
const path = require("path");
const fs = require("fs");
const { URL } = require("url");
const { captureScreenshotsWithAnimationWait } = require("./lib/screenshot-with-animation-wait");

const dbUrl = process.env.DB || "mongodb://127.0.0.1:27017/apprised-dashboard";
const dbName = "apprised-dashboard";
const colName = "casestudies";

const ROOT = process.cwd();
const WORK_DIR = path.join(ROOT, "images", "work");
const SCREENS_DIR = path.join(ROOT, "images", "screens");

function slugify(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseArgs() {
  const args = process.argv.slice(2);
  let url = null;
  let title = null;
  let slug = null;
  let file = null;
  let explicitTitle = false;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--title" && args[i + 1]) {
      title = args[++i];
      explicitTitle = true;
    } else if (args[i] === "--slug" && args[i + 1]) {
      slug = args[++i];
    } else if (args[i] === "--file" && args[i + 1]) {
      file = args[++i];
    } else if (!args[i].startsWith("--") && !url) {
      url = args[i];
    }
  }

  if (file) {
    if (!fs.existsSync(file)) {
      console.error("File not found:", file);
      process.exit(1);
    }
    const lines = fs.readFileSync(file, "utf8").split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith("#"));
    const entries = [];
    for (const line of lines) {
      const parts = line.split(/\s*\|\s*/).map((s) => s.trim());
      let u = parts[0];
      if (!u) continue;
      if (!u.startsWith("http")) u = "https://" + u;
      let parsed;
      try {
        parsed = new URL(u);
      } catch (e) {
        console.warn("Skipping invalid URL:", line);
        continue;
      }
      const domainSlug = parsed.hostname.replace(/^www\./, "").replace(/\./g, "-");
      const explicitTitle = !!parts[1];
      const t = parts[1] || parsed.hostname.replace(/^www\./, "");
      const s = parts[2] || slugify(t) || domainSlug;
      entries.push({ url: u, title: t, slug: s, usePageTitle: !explicitTitle });
    }
    return { batch: entries };
  }

  if (!url) {
    console.error("Usage: node extract-case-study.js <website-url> [--title \"Name\"] [--slug my-slug]");
    console.error("       node extract-case-study.js --file urls.txt");
    process.exit(1);
  }

  if (!url.startsWith("http")) url = "https://" + url;
  let parsed;
  try {
    parsed = new URL(url);
  } catch (e) {
    console.error("Invalid URL:", url);
    process.exit(1);
  }

  const domainSlug = parsed.hostname.replace(/^www\./, "").replace(/\./g, "-");
  if (!title) title = parsed.hostname.replace(/^www\./, "");
  if (!slug) slug = slugify(title) || domainSlug;

  return { url, title, slug, usePageTitle: !explicitTitle };
}

function ensureDirs() {
  [WORK_DIR, SCREENS_DIR].forEach((d) => {
    if (!fs.existsSync(d)) {
      fs.mkdirSync(d, { recursive: true });
      console.log("Created", path.relative(ROOT, d));
    }
  });
}

function getBusinessNameFromPage(page) {
  return page.evaluate(() => {
    const og = document.querySelector('meta[property="og:site_name"]');
    if (og && og.content && og.content.trim()) {
      let s = og.content.trim();
      s = s.replace(/\s*\|\s*.*$/, "").replace(/\s*[–—-]\s*.*$/, "").replace(/\s*•\s*.*$/, "").trim();
      return s || null;
    }
    let t = (document.title || "").trim();
    if (!t) return null;
    t = t.replace(/\s*\|\s*.*$/, "").replace(/\s*[–—-]\s*.*$/, "").replace(/\s*•\s*.*$/, "").trim();
    if (!t) return null;
    const maxWords = 6;
    const words = t.split(/\s+/);
    if (words.length > maxWords) return words.slice(0, maxWords).join(" ");
    return t;
  });
}

async function extractLogoUrl(page, baseUrl) {
  const candidates = await page.evaluate(() => {
    const out = [];
    const seen = new Set();

    const check = (img) => {
      if (!img || !img.src) return;
      let s = img.src.trim();
      if (s.startsWith("data:")) return; // skip data URIs for simplicity
      if (seen.has(s)) return;
      seen.add(s);

      const alt = (img.alt || "").toLowerCase();
      const cls = (img.className && typeof img.className === "string" ? img.className : "").toLowerCase();
      const id = (img.id || "").toLowerCase();
      const parent = img.closest("header, nav, [class*='logo'], [id*='logo'], [class*='brand']");
      let score = (alt.includes("logo") ? 10 : 0) + (cls.includes("logo") || id.includes("logo") ? 8 : 0) + (parent ? 5 : 0);

      let w = 0, h = 0;
      try {
        w = img.naturalWidth || img.width || 0;
        h = img.naturalHeight || img.height || 0;
      } catch (_) {}
      if (w > 0 && h > 0 && (w > 600 || h > 200)) score -= 3; // prefer smaller logos

      out.push({ src: s, score });
    };

    document.querySelectorAll("header img, nav img, [class*='logo'] img, [id*='logo'] img, img[alt*='logo']").forEach(check);
    if (out.length === 0) document.querySelectorAll("header img, nav img").forEach(check);
    if (out.length === 0) {
      const og = document.querySelector('meta[property="og:image"]');
      if (og && og.content) out.push({ src: og.content, score: 1 });
    }

    out.sort((a, b) => b.score - a.score);
    return out.slice(0, 5).map((x) => x.src);
  });

  for (const src of candidates) {
    try {
      let absolute = src;
      if (src.startsWith("//")) absolute = "https:" + src;
      else if (src.startsWith("/")) absolute = new URL(src, baseUrl).href;
      else if (!src.startsWith("http")) absolute = new URL(src, baseUrl).href;
      return absolute;
    } catch (_) {}
  }
  return null;
}

function getLogoExt(contentType, url) {
  const u = (url || "").toLowerCase();
  if (u.includes(".svg")) return "svg";
  if (u.includes(".webp")) return "webp";
  if (u.includes(".png")) return "png";
  if (u.includes(".jpg") || u.includes(".jpeg")) return "jpg";
  const ct = (contentType || "").toLowerCase();
  if (ct.includes("svg")) return "svg";
  if (ct.includes("webp")) return "webp";
  if (ct.includes("png")) return "png";
  return "png";
}

async function fetchLogoWithType(imgUrl) {
  const res = await fetch(imgUrl, {
    headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const ext = getLogoExt(res.headers.get("content-type"), imgUrl);
  return { buf, ext };
}

async function addToDatabase(doc) {
  const client = new MongoClient(dbUrl, { useUnifiedTopology: true });
  await client.connect();
  const col = client.db(dbName).collection(colName);

  const conflict = await col.findOne({ url: { $regex: "^" + doc.url + "$", $options: "i" } });
  if (conflict) {
    await client.close();
    throw new Error(`Case study with slug "${doc.url}" already exists. Use a different --slug or delete it in the dashboard.`);
  }

  const existing = await col.find({}).toArray();
  for (const cs of existing) {
    const o = cs.order != null ? cs.order : 999999;
    await col.updateOne({ _id: cs._id }, { $set: { order: o + 1 } });
  }
  doc.order = 0;
  await col.insertOne(doc);
  await client.close();
}

async function runOne(url, title, slug, usePageTitle = false) {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  let logoRel = null;
  let desktopRel = null;
  let mobileRel = null;

  try {
    const page = await browser.newPage();
    await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0");
    await page.setExtraHTTPHeaders({ "Accept-Language": "en-US,en;q=0.9" });

    await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 });

    if (usePageTitle) {
      const businessName = await getBusinessNameFromPage(page);
      if (businessName) title = businessName;
    }

    const logoUrl = await extractLogoUrl(page, url);
    if (logoUrl) {
      try {
        const { buf, ext } = await fetchLogoWithType(logoUrl);
        const logoFile = path.join(WORK_DIR, `${slug}-logo.${ext}`);
        fs.writeFileSync(logoFile, buf);
        logoRel = `images/work/${slug}-logo.${ext}`;
      } catch (e) {
        console.warn("  Could not save logo:", e.message);
      }
    }

    const screens = await captureScreenshotsWithAnimationWait(page, slug, SCREENS_DIR);
    desktopRel = screens.fullpagedesktop;
    mobileRel = screens.fullpagemobile;
  } finally {
    await browser.close();
  }

  let shortdesc = `${title} – case study. Edit this description in the dashboard.`;
  if (!shortdesc.trim().match(/[.!?]$/)) shortdesc = shortdesc.trim() + ".";

  const doc = {
    title,
    url: slug,
    shortdesc,
    fullpagedesktop: desktopRel,
    fullpagemobile: mobileRel,
    website: url.startsWith("http") ? url : "https://" + url,
    useCustomReadMoreLink: true,
    customReadMoreUrl: url.startsWith("http") ? url : "https://" + url,
  };
  if (logoRel) doc.logo = logoRel;
  await addToDatabase(doc);
  return { slug, logoRel, desktopRel, mobileRel };
}

async function main() {
  const parsed = parseArgs();
  ensureDirs();

  let jobs = parsed.batch ? parsed.batch : [{ url: parsed.url, title: parsed.title, slug: parsed.slug, usePageTitle: parsed.usePageTitle }];
  if (parsed.batch) jobs = jobs.reverse();

  console.log("\n=== Extract Case Study ===\n");

  for (let i = 0; i < jobs.length; i++) {
    const { url, title, slug, usePageTitle = false } = jobs[i];
    console.log(`[${i + 1}/${jobs.length}] ${title} (${url})`);
    console.log("  Loading...");
    try {
      const result = await runOne(url, title, slug, usePageTitle);
      console.log("  Logo:", result.logoRel || "(none)");
      console.log("  Desktop:", result.desktopRel);
      console.log("  Mobile:", result.mobileRel);
      console.log("  Added. View: http://localhost:3000/portfolio/" + result.slug);
    } catch (err) {
      console.error("  Error:", err.message);
    }
    console.log("");
  }

  console.log("Done. Edit at: http://localhost:3000/dashboard/case-studies");
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
