const { MongoClient } = require('mongodb');

const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
const dbName = "apprised-dashboard";
const colName = "casestudies";

const caseStudies = [
  {
    title: "SANY New York",
    url: "sany-new-york",
    shortdesc: "SANY New York is one of the most well known and growing industrial equipment supplier in the US. Our team built a fully responsive website that focuses on SANY's New York Website with the flexibility to add more as the company",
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
    shortdesc: "SANY New York is one of the most well known and growing industrial equipment supplier in the US. Our team built a fully responsive website that focuses on SANY's New York Website with the flexibility to add more as the company",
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
    shortdesc: "Buffalo Auto Skins is a premier Luxury Vinyl Wrap company located in Buffalo, NY. Featuring Austin Weil, one of the top rated Vinyl Wrap experts in the industry. With their incredibly unique work and distinctive culture, we knew right away that Buffalo Auto Skins would be a good",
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
    shortdesc: "Salon Sorella is a newly introduced and fast growing beauty salon located on Main St. in Clarence, New York. They offer a range of services such as women's cuts, lash & hair extensions, and coloring. Salon Sorella contacted Apprised Marketing to improve their online presence & lead acquisition. After a few short weeks, we were able to increase lead acquisition by 238% as well as reduce the cost per lead by",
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
    shortdesc: "Being a leader in Construction, Switala-Berner sought the help of Apprised to improve the performance of their website & lead acquisition efforts. After three months of working together, we were able to reduce the cost per lead by 497% while increasing conversion rates over 300% - and that was just the beginning. With campaign expansion and",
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
    shortdesc: "Kistner Concrete, a leader in pre cast concrete had an established, successful business. Before working with Apprised Marketing, Kistner concrete's marketing efforts in their SEO & Website performance wasn't as good as they wanted it to be. They needed to find an agency that could adapt to their traffic-heavy industry while helping to surpass their competitors and gain and edge in their industry. Since starting to work with Apprised they've seen a 237%",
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
    shortdesc: "John Dugan has been a teacher & tutor out of the D.C. area for over 15 years. Mr. Dugan specializes in preparing students for the HSPT and SSAT examinations. The COVID-19 pandemic changed Mr. Dugan's business model from in-person to online. Mr. Dugan contacted Apprised Marketing in hopes to create a brand new website and increase his online presence. Mr. Dugan has utilized",
    logo: "images/client/mrdugan.png",
    videoimg: "images/work/mrdugan.thumb.jpg",
    video1: "images/work/mrdugan.webm",
    video2: "images/work/mrdugan.mp4",
    service1: "New Website",
    service2: "Local SEO optimization",
    service3: "GMB Optimization + Premium Posts",
    service4: "High Tempo Landing Page Testing",
    service5: "Social Media Management"
  },
  {
    title: "Holiday Cards For Our Military Challenge",
    url: "militaryholidaycardchallenge",
    shortdesc: "Holiday Cards For Our Military Challenge is a non-profit organization which sends personalized cards to our deployed U.S. troops. Since 2003, Dr. Laura Landerman-Garber has dedicated her free time to sending over 240,000+ cards to our troops. Holiday Cards For Our Military Challenge contacted Apprised Marketing looking to improve their website and",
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
    service3: "SEO Optimization"
  },
  {
    title: "Buffalos Best Flooring",
    url: "buffalos-best-flooring",
    shortdesc: "Buffalo's Best Flooring needed a great looking website to get the word out about their flooring and installation service. Our developers designed a website to fit their brand and make it easy for consumers to learn about their services.",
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
    service2: "Digital Marketing"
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

