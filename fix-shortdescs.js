#!/usr/bin/env node
/**
 * Fix truncated case study shortdescs – complete each so it ends with a period.
 */
require("dotenv").config();
const { MongoClient } = require("mongodb");

const dbUrl = process.env.DB || "mongodb://127.0.0.1:27017/apprised-dashboard";

const FIXES = [
  { slug: "sany-new-york", shortdesc: "SANY New York is one of the most well known and growing industrial equipment suppliers in the US. Our team built a fully responsive website that focuses on SANY's New York presence with the flexibility to add more as the company grows." },
  { slug: "upstate-steel", shortdesc: "Upstate Steel is one of the most recognizable brands in the Western New York industrial scene. We built a fully responsive website and helped increase their traffic and visibility." },
  { slug: "buffalo-auto-skins", shortdesc: "Buffalo Auto Skins is a premier Luxury Vinyl Wrap company in Buffalo, NY, featuring Austin Weil, one of the top rated experts in the industry. With their unique work and distinctive culture, we knew Buffalo Auto Skins would be a great fit. We built their website and strengthened their online presence." },
  { slug: "salon-sorella", shortdesc: "Salon Sorella is a fast growing beauty salon on Main St. in Clarence, New York, offering women's cuts, lash and hair extensions, and coloring. They contacted Apprised to improve their online presence and lead acquisition. After a few short weeks, we increased lead acquisition by 238% and reduced the cost per lead significantly." },
  { slug: "switala-berner", shortdesc: "Switala-Berner is a leader in construction. They sought Apprised's help to improve their website and lead acquisition. After three months, we reduced the cost per lead by 497% and increased conversion rates over 300%. With campaign expansion and ongoing optimization, results continue to grow." },
  { slug: "kistner", shortdesc: "Kistner Concrete, a leader in precast concrete, had an established business but wanted stronger SEO and web performance. They needed an agency that could adapt to their traffic-heavy industry. Since working with Apprised, they've seen a 237% increase in organic traffic and lead form submissions." },
  { slug: "mrdugan", shortdesc: "John Dugan has been a teacher and tutor in the D.C. area for over 15 years, specializing in HSPT and SSAT prep. The pandemic shifted his model from in-person to online. He contacted Apprised to build a new website and increase his online presence. Mr. Dugan has utilized our work to grow his tutoring practice." },
  { slug: "militaryholidaycardchallenge", shortdesc: "Holiday Cards For Our Military Challenge is a non-profit that sends personalized cards to deployed U.S. troops. Since 2003, Dr. Laura Landerman-Garber has sent over 240,000+ cards. They contacted Apprised to improve their website and reach more supporters." },
  { slug: "nz-labs", shortdesc: "NZ Labs is a client of Apprised Marketing. We've worked together to improve their online presence and digital marketing efforts." },
  { slug: "buffalos-best-flooring", shortdesc: "Buffalo's Best Flooring needed a great looking website to promote their flooring and installation services. Our developers designed a site to fit their brand and make it easy for consumers to learn about their offerings." },
  { slug: "largo-capital", shortdesc: "Largo Capital is a client of Apprised Marketing. We've worked together to improve their online presence and digital marketing efforts." },
  { slug: "fresh-wall-paint", shortdesc: "Fresh Wall Paint is a client of Apprised Marketing. We've worked together to improve their online presence and digital marketing efforts." },
  { slug: "andale-depew", shortdesc: "Andale Depew is a client of Apprised Marketing. We've worked together to improve their online presence and digital marketing efforts." },
  { slug: "largocapital-com", shortdesc: "Largo Capital is a client of Apprised Marketing. We've worked together to improve their online presence and digital marketing efforts." },
  { slug: "nzlabs-io", shortdesc: "NZ Labs is a staff augmentation and technology company. We've worked together to improve their online presence and digital marketing efforts." },
  { slug: "denticosconcreteconstructioninc-com", shortdesc: "Dentico's Concrete Construction is one of Western New York's favorite concrete companies. We built a responsive website and strengthened their local presence." },
  { slug: "opusmedical-com", shortdesc: "Opus Medical is a healthcare client of Apprised Marketing. We've worked together to improve their online presence and reach more patients." },
  { slug: "healthkeyswater-com", shortdesc: "Health Keys Water Purification provides water purification solutions. We built their website and helped them connect with more customers online." },
  { slug: "mrdugan-net", shortdesc: "Mr. Dugan has been a teacher and tutor for over 15 years, specializing in HSPT and SSAT prep. We built a new website and boosted his online presence." },
  { slug: "newmannation-com", shortdesc: "Newman Nation is a client of Apprised Marketing. We've worked together to improve their online presence and digital marketing efforts." },
  { slug: "randbroofing-com", shortdesc: "R&B Roofing & Remodeling is a top-rated roofing contractor in Pittsburgh. We built their website and helped them generate more leads online." },
  { slug: "empireexcavatingandseptic-com", shortdesc: "Empire Excavating & Septic provides excavating and septic tank services in Buffalo and Akron, NY. We built their website and strengthened their local presence." },
  { slug: "asphaltservicesme-com", shortdesc: "Asphalt Services is a paving expert in Maine. We built their website and helped them reach more customers searching for paving and asphalt work." },
  { slug: "mane22salon-com", shortdesc: "Mane 22 Hair Salon is a hair salon in Williamsville, NY, offering cuts, lash extensions, and more. We built their website and improved their online presence." },
  { slug: "gimmegolftap-com", shortdesc: "Gimme Golf offers golf simulators and a sports bar experience. We built their website and helped them attract more customers online." },
];

async function main() {
  const client = new MongoClient(dbUrl, { useUnifiedTopology: true });
  await client.connect();
  const col = client.db("apprised-dashboard").collection("casestudies");

  console.log("\n=== Fix truncated shortdescs ===\n");

  let updated = 0;

  for (const fix of FIXES) {
    const r = await col.updateOne(
      { url: new RegExp("^" + fix.slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$", "i") },
      { $set: { shortdesc: fix.shortdesc } }
    );
    if (r.matchedCount) {
      console.log("Fixed:", fix.slug);
      updated++;
    }
  }

  const all = await col.find({}).toArray();
  for (const doc of all) {
    const s = (doc.shortdesc || "").trim();
    if (!s || /[.!?]$/.test(s)) continue;
    await col.updateOne({ _id: doc._id }, { $set: { shortdesc: s.replace(/\s+$/, "") + "." } });
    console.log("Fixed (appended .):", doc.title || doc.url);
    updated++;
  }

  await client.close();
  console.log("\nDone. Updated", updated, "case studies.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
