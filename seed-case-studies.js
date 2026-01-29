const { MongoClient } = require('mongodb');

const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
const dbName = "apprised-dashboard";
const colName = "casestudies";

const caseStudies = [
  {
    title: "SANY New York",
    url: "sany-new-york",
    shortdesc: "SANY New York is one of the most well known and growing industrial equipment suppliers in the US. Our team built a fully responsive website that focuses on SANY's New York presence with the flexibility to add more as the company grows.",
    logo: "images/client/logo-sany-ny.png",
    fullpagedesktop: "images/screens/sany-new-york.jpg",
    fullpagemobile: "images/screens/sany-new-york-mobile.jpg",
    service1: "Interactive Analytic Dashboard",
    service2: "SLIM",
    service3: "Website Built by Apprised",
    service4: "Search Engine Marketing Campaign",
    service5: "Strategy planning & Goal discovery"
  },
  {
    title: "Upstate Steel",
    url: "upstate-steel",
    shortdesc: "Upstate Steel is one of the most recognizable brands in the Western New York industrial scene. We built a fully responsive website and helped increase their traffic and visibility.",
    logo: "images/client/upstateSteelLogo.png",
    fullpagedesktop: "images/screens/upstate-steel.jpg",
    fullpagemobile: "images/screens/upstate-steel-mobile.jpg",
    service1: "Website Built by Apprised",
    service2: "Lead Generation",
    service3: "Goal Discovery & Planning",
    service4: "SLIM"
  },
  {
    title: "Buffalo Auto Skins",
    url: "buffalo-auto-skins",
    shortdesc: "Buffalo Auto Skins is a premier Luxury Vinyl Wrap company in Buffalo, NY, featuring Austin Weil, one of the top rated experts in the industry. With their unique work and distinctive culture, we knew Buffalo Auto Skins would be a great fit. We built their website and strengthened their online presence.",
    logo: "images/client/buffaloautoskins.png",
    fullpagedesktop: "images/screens/buffaloautoskins.jpg",
    fullpagemobile: "images/screens/buffaloautoskins-mobile.jpg",
    service1: "SLIM Plus",
    service2: "Website Built by Apprised",
    service3: "Search Engine Marketing Campaign",
    service4: "Strategy Planning & Goal Discovery"
  },
  {
    title: "Salon Sorella",
    url: "salon-sorella",
    shortdesc: "Salon Sorella is a fast growing beauty salon on Main St. in Clarence, New York, offering women's cuts, lash and hair extensions, and coloring. They contacted Apprised to improve their online presence and lead acquisition. After a few short weeks, we increased lead acquisition by 238% and reduced the cost per lead significantly.",
    logo: "images/client/salonsorella logo.png",
    videoimg: "images/work/salon-sorella.thumb.jpg",
    video1: "images/work/salon-sorella.webm",
    video2: "images/work/salon-sorella.mp4",
    service1: "Brand New Website",
    service2: "Local SEO Campaign",
    service3: "Google My Business Optimization + Premium Posts",
    service4: "User friendly Chat Bot",
    service5: "High Tempo Landing Page Testing",
    service6: "Social Media Management"
  },
  {
    title: "Switala Berner",
    url: "switala-berner",
    shortdesc: "Switala-Berner is a leader in construction. They sought Apprised's help to improve their website and lead acquisition. After three months, we reduced the cost per lead by 497% and increased conversion rates over 300%. With campaign expansion and ongoing optimization, results continue to grow.",
    logo: "images/client/SwitalaBernerLogo.png",
    videoimg: "images/work/switala.thumb.jpg",
    video1: "images/work/switala_VP8.webm",
    video2: "images/work/switala.mp4",
    service1: "Brand New Beautiful Website",
    service2: "Advanced SEO Campaign",
    service3: "Local SEO Campaign",
    service4: "GMB Optimization"
  },
  {
    title: "Kistner Concrete",
    url: "kistner",
    shortdesc: "Kistner Concrete, a leader in precast concrete, had an established business but wanted stronger SEO and web performance. They needed an agency that could adapt to their traffic-heavy industry. Since working with Apprised, they've seen a 237% increase in organic traffic and lead form submissions.",
    logo: "images/client/kistner.png",
    videoimg: "images/work/kistner.thumb.jpg",
    video1: "images/work/kistner.webm",
    video2: "images/work/kistner.mp4",
    service1: "Weekly Edit Meetings",
    service2: "Local SEO Optimization",
    service3: "High Tempo Landing Page Testing",
    service4: "Social Media Management",
    service5: "User Friendly Website Dashboard",
    service6: "User Friendly Chat Bot"
  },
  {
    title: "John Dugan",
    url: "mrdugan",
    shortdesc: "John Dugan has been a teacher and tutor in the D.C. area for over 15 years, specializing in HSPT and SSAT prep. The pandemic shifted his model from in-person to online. He contacted Apprised to build a new website and increase his online presence. Mr. Dugan has utilized our work to grow his tutoring practice.",
    logo: "images/client/mrdugan.png",
    videoimg: "images/work/mrdugan.thumb.jpg",
    video1: "images/work/mrdugan.webm",
    video2: "images/work/mrdugan.mp4",
    service1: "New Website",
    service2: "Local SEO optimization",
    service3: "GMB Optimization + Premium Posts",
    service4: "High Tempo Landing Page Testing",
    service5: "Social Media Management",
    website: "https://mrdugan.net",
    useCustomReadMoreLink: true,
    customReadMoreUrl: "https://mrdugan.net"
  },
  {
    title: "Holiday Cards For Our Military Challenge",
    url: "militaryholidaycardchallenge",
    shortdesc: "Holiday Cards For Our Military Challenge is a non-profit that sends personalized cards to deployed U.S. troops. Since 2003, Dr. Laura Landerman-Garber has sent over 240,000+ cards. They contacted Apprised to improve their website and reach more supporters.",
    logo: "images/client/military.png",
    videoimg: "images/work/militaryholidaycardchallenge.thumb.jpg",
    video1: "images/work/militaryholidaycardchallenge.webm",
    video2: "images/work/militaryholidaycardchallenge.mp4",
    service1: "Brand New Website",
    service2: "Local SEO Optimization",
    service3: "High Tempo Landing Page Testing",
    service4: "Social Media Management",
    service5: "User Friendly Website Dashboard",
    service6: "User Friendly Chat Bot"
  },
  {
    title: "NZ Labs",
    url: "nz-labs",
    shortdesc: "NZ Labs is a client of Apprised Marketing. We've worked together to improve their online presence and digital marketing efforts.",
    logo: "images/clients/nzlabs.png",
    fullpagedesktop: "images/clients/nzlabs.jpg",
    service1: "Website Development",
    service2: "Digital Marketing",
    service3: "SEO Optimization",
    website: "https://nzlabs.io",
    useCustomReadMoreLink: true,
    customReadMoreUrl: "https://nzlabs.io"
  },
  {
    title: "Buffalos Best Flooring",
    url: "buffalos-best-flooring",
    shortdesc: "Buffalo's Best Flooring needed a great looking website to promote their flooring and installation services. Our developers designed a site to fit their brand and make it easy for consumers to learn about their offerings.",
    logo: "images/client/bbf.png",
    fullpagedesktop: "images/screens/buffalosbestflooring.jpg",
    fullpagemobile: "images/screens/buffalosbestflooring-mobile.jpg",
    service1: "SLIM +",
    service2: "Website Built by Apprised",
    service3: "Search Engine Marketing Campaign",
    service4: "Goal Discovery & Strategy Planning"
  },
  {
    title: "Largo Capital",
    url: "largo-capital",
    shortdesc: "Largo Capital is a client of Apprised Marketing. We've worked together to improve their online presence and digital marketing efforts.",
    service1: "Website Development",
    service2: "Digital Marketing",
    website: "https://largocapital.com",
    useCustomReadMoreLink: true,
    customReadMoreUrl: "https://largocapital.com"
  },
  {
    title: "Fresh Wall Paint",
    url: "fresh-wall-paint",
    shortdesc: "Fresh Wall Paint is a client of Apprised Marketing. We've worked together to improve their online presence and digital marketing efforts.",
    service1: "Website Development",
    service2: "Digital Marketing"
  },
  {
    title: "Andale Depew",
    url: "andale-depew",
    shortdesc: "Andale Depew is a client of Apprised Marketing. We've worked together to improve their online presence and digital marketing efforts.",
    service1: "Website Development",
    service2: "Digital Marketing"
  }
];

async function seedDatabase() {
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
  });
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db(dbName);
    const col = db.collection(colName);
    
    // Clear existing case studies
    await col.deleteMany({});
    console.log('Cleared existing case studies');
    
    // Insert case studies
    const result = await col.insertMany(caseStudies);
    console.log(`\n✓ Successfully inserted ${result.insertedCount} case studies:`);
    
    caseStudies.forEach((cs, i) => {
      console.log(`  ${i + 1}. ${cs.title} (${cs.url})`);
    });
    
    console.log('\n✓ Database seeded successfully!');
    
  } catch (err) {
    console.error('Error seeding database:', err.message);
  } finally {
    await client.close();
  }
}

seedDatabase();

