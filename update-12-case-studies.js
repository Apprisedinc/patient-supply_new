#!/usr/bin/env node
/**
 * Update the 12 extracted case studies with:
 * - Business name only (title)
 * - Complete shortdesc ending in period
 * - service1-6 bullet points (what we did)
 * - website URL for "Visit Website" button
 */
require("dotenv").config();
const { MongoClient } = require("mongodb");

const dbUrl = process.env.DB || "mongodb://127.0.0.1:27017/apprised-dashboard";

const UPDATES = [
  {
    slug: "largocapital-com",
    title: "Largo Capital",
    website: "https://largocapital.com",
    shortdesc: "Largo Capital is a client of Apprised Marketing. We've worked together to improve their online presence and digital marketing efforts.",
    service1: "Website Development",
    service2: "Digital Marketing",
    service3: "Strategy Planning & Goal Discovery",
  },
  {
    slug: "nzlabs-io",
    title: "NZ Labs",
    website: "https://nzlabs.io",
    shortdesc: "NZ Labs is a staff augmentation and technology company. We've worked together to improve their online presence and digital marketing efforts.",
    service1: "Website Development",
    service2: "Digital Marketing",
    service3: "Search Engine Marketing",
    service4: "Strategy Planning & Goal Discovery",
  },
  {
    slug: "denticosconcreteconstructioninc-com",
    title: "Dentico's Concrete Construction",
    website: "https://denticosconcreteconstructioninc.com",
    shortdesc: "Dentico's Concrete Construction is one of Western New York's favorite concrete companies. We built a responsive website and strengthened their local presence.",
    service1: "Website Built by Apprised",
    service2: "Local SEO Campaign",
    service3: "Google My Business Optimization",
    service4: "Strategy Planning & Goal Discovery",
  },
  {
    slug: "opusmedical-com",
    title: "Opus Medical",
    website: "https://opusmedical.com",
    shortdesc: "Opus Medical is a healthcare client of Apprised Marketing. We've worked together to improve their online presence and reach more patients.",
    service1: "Website Built by Apprised",
    service2: "Local SEO",
    service3: "Digital Marketing",
  },
  {
    slug: "healthkeyswater-com",
    title: "Health Keys Water",
    website: "https://healthkeyswater.com",
    shortdesc: "Health Keys Water Purification provides water purification solutions. We built their website and helped them connect with more customers online.",
    service1: "Website Built by Apprised",
    service2: "Local SEO",
    service3: "Digital Marketing",
  },
  {
    slug: "mrdugan-net",
    title: "Mr. Dugan",
    website: "https://mrdugan.net",
    shortdesc: "Mr. Dugan has been a teacher and tutor for over 15 years, specializing in HSPT and SSAT prep. We built a new website and boosted his online presence.",
    service1: "New Website",
    service2: "Local SEO Optimization",
    service3: "GMB Optimization",
    service4: "Strategy Planning & Goal Discovery",
  },
  {
    slug: "newmannation-com",
    title: "Newman Nation",
    website: "https://newmannation.com",
    shortdesc: "Newman Nation is a client of Apprised Marketing. We've worked together to improve their online presence and digital marketing efforts.",
    service1: "Website Development",
    service2: "Digital Marketing",
    service3: "Strategy Planning & Goal Discovery",
  },
  {
    slug: "randbroofing-com",
    title: "R&B Roofing & Remodeling",
    website: "https://randbroofing.com",
    shortdesc: "R&B Roofing & Remodeling is a top-rated roofing contractor in Pittsburgh. We built their website and helped them generate more leads online.",
    service1: "Website Built by Apprised",
    service2: "Local SEO Campaign",
    service3: "Lead Generation",
    service4: "Google My Business Optimization",
  },
  {
    slug: "empireexcavatingandseptic-com",
    title: "Empire Excavating & Septic",
    website: "https://empireexcavatingandseptic.com",
    shortdesc: "Empire Excavating & Septic provides excavating and septic tank services in Buffalo and Akron, NY. We built their website and strengthened their local presence.",
    service1: "Website Built by Apprised",
    service2: "Local SEO Campaign",
    service3: "Google My Business Optimization",
    service4: "Strategy Planning & Goal Discovery",
  },
  {
    slug: "asphaltservicesme-com",
    title: "Asphalt Services",
    website: "https://asphaltservicesme.com",
    shortdesc: "Asphalt Services is a paving expert in Maine. We built their website and helped them reach more customers searching for paving and asphalt work.",
    service1: "Website Built by Apprised",
    service2: "Local SEO Campaign",
    service3: "Digital Marketing",
  },
  {
    slug: "mane22salon-com",
    title: "Mane 22 Hair Salon",
    website: "https://mane22salon.com",
    shortdesc: "Mane 22 Hair Salon is a hair salon in Williamsville, NY, offering cuts, lash extensions, and more. We built their website and improved their online presence.",
    service1: "Website Built by Apprised",
    service2: "Local SEO Campaign",
    service3: "Google My Business Optimization",
    service4: "Social Media Management",
  },
  {
    slug: "gimmegolftap-com",
    title: "Gimme Golf",
    website: "https://gimmegolftap.com",
    shortdesc: "Gimme Golf offers golf simulators and a sports bar experience. We built their website and helped them attract more customers online.",
    service1: "Website Built by Apprised",
    service2: "Local SEO",
    service3: "Digital Marketing",
    service4: "Strategy Planning & Goal Discovery",
  },
];

async function main() {
  const client = new MongoClient(dbUrl, { useUnifiedTopology: true });
  await client.connect();
  const col = client.db("apprised-dashboard").collection("casestudies");

  console.log("\n=== Update 12 Case Studies ===\n");

  for (const u of UPDATES) {
    const update = {
      title: u.title,
      shortdesc: u.shortdesc,
      website: u.website,
      useCustomReadMoreLink: true,
      customReadMoreUrl: u.website,
    };
    if (u.service1) update.service1 = u.service1;
    if (u.service2) update.service2 = u.service2;
    if (u.service3) update.service3 = u.service3;
    if (u.service4) update.service4 = u.service4;
    if (u.service5) update.service5 = u.service5;
    if (u.service6) update.service6 = u.service6;

    const r = await col.updateOne(
      { url: new RegExp("^" + u.slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$", "i") },
      { $set: update }
    );
    if (r.matchedCount) console.log("Updated:", u.title);
    else console.log("Not found:", u.slug);
  }

  await client.close();
  console.log("\nDone.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
