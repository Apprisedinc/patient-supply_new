#!/usr/bin/env node
/**
 * Add website URL (Visit Website button) to case studies where we know the link.
 * Covers both seed slugs (nz-labs, largo-capital, mrdugan) and extracted (nzlabs-io, etc.).
 */
require("dotenv").config();
const { MongoClient } = require("mongodb");

const dbUrl = process.env.DB || "mongodb://127.0.0.1:27017/apprised-dashboard";

const SLUG_TO_WEBSITE = [
  { slug: "sany-new-york", website: "https://sanynewyork.com" },
  { slug: "upstate-steel", website: "https://upstatesteel.com" },
  { slug: "buffalo-auto-skins", website: "https://buffaloautoskins.com" },
  { slug: "kistner", website: "https://kistner.com" },
  { slug: "militaryholidaycardchallenge", website: "https://holidaymilitarycardchallenge.com" },
  { slug: "fresh-wall-paint", website: "https://freshwallpaint.com" },
  { slug: "freshwallpaint", website: "https://freshwallpaint.com" },
  { slug: "nz-labs", website: "https://nzlabs.io" },
  { slug: "nzlabs-io", website: "https://nzlabs.io" },
  { slug: "largo-capital", website: "https://largocapital.com" },
  { slug: "largocapital-com", website: "https://largocapital.com" },
  { slug: "mrdugan", website: "https://mrdugan.net" },
  { slug: "mrdugan-net", website: "https://mrdugan.net" },
  { slug: "denticosconcreteconstructioninc-com", website: "https://denticosconcreteconstructioninc.com" },
  { slug: "opusmedical-com", website: "https://opusmedical.com" },
  { slug: "healthkeyswater-com", website: "https://healthkeyswater.com" },
  { slug: "newmannation-com", website: "https://newmannation.com" },
  { slug: "randbroofing-com", website: "https://randbroofing.com" },
  { slug: "empireexcavatingandseptic-com", website: "https://empireexcavatingandseptic.com" },
  { slug: "asphaltservicesme-com", website: "https://asphaltservicesme.com" },
  { slug: "mane22salon-com", website: "https://mane22salon.com" },
  { slug: "gimmegolftap-com", website: "https://gimmegolftap.com" },
  { slug: "short-par-4", website: "https://shortpar4.com" },
];

async function main() {
  const client = new MongoClient(dbUrl, { useUnifiedTopology: true });
  await client.connect();
  const col = client.db("apprised-dashboard").collection("casestudies");

  console.log("\n=== Add Visit Website URLs ===\n");

  let updated = 0;
  for (const { slug, website } of SLUG_TO_WEBSITE) {
    const r = await col.updateOne(
      { url: new RegExp("^" + slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$", "i") },
      {
        $set: {
          website,
          useCustomReadMoreLink: true,
          customReadMoreUrl: website,
        },
      }
    );
    if (r.matchedCount) {
      console.log("Updated:", slug, "->", website);
      updated++;
    }
  }

  await client.close();
  console.log("\nDone. Updated", updated, "case studies.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
