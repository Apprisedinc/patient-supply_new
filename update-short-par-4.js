#!/usr/bin/env node
/**
 * Update Short Par 4 case study with curated shortdesc and service bullets.
 */
require("dotenv").config();
const { MongoClient } = require("mongodb");

const dbUrl = process.env.DB || "mongodb://127.0.0.1:27017/apprised-dashboard";

const update = {
  title: "Short Par 4",
  shortdesc: "Short Par 4 is a golf apparel subscription service that delivers curated clothing and accessories to golfers each month. We built their website and helped them grow their online presence and subscriber base.",
  website: "https://shortpar4.com",
  useCustomReadMoreLink: true,
  customReadMoreUrl: "https://shortpar4.com",
  service1: "Website Built by Apprised",
  service2: "E‑commerce & Subscription Experience",
  service3: "Digital Marketing",
  service4: "Strategy Planning & Goal Discovery",
};

async function main() {
  const client = new MongoClient(dbUrl, { useUnifiedTopology: true });
  await client.connect();
  const col = client.db("apprised-dashboard").collection("casestudies");

  const r = await col.updateOne(
    { url: "short-par-4" },
    { $set: update }
  );

  if (r.matchedCount) {
    console.log("Updated Short Par 4 case study.");
  } else {
    console.log("Case study 'short-par-4' not found.");
  }
  await client.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
