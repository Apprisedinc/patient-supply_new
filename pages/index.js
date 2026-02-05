import React from 'react'
import Head from 'next/head'
import Homepage from '../pagefiles/new-home'
import fetch from "isomorphic-unfetch";

// Static fallback when MongoDB is unavailable (e.g. local dev without DB).
// Run `node seed-case-studies.js` with MongoDB running for full data.
const STATIC_CASE_STUDIES_FALLBACK = [
  { title: "SANY New York", url: "sany-new-york", shortdesc: "SANY New York is one of the most well known and growing industrial equipment suppliers in the US. Our team built a fully responsive website.", logo: "images/work/sany-new-york-logo.png", fullpagedesktop: "images/screens/sany-new-york.jpg", fullpagemobile: "images/screens/sany-new-york-mobile.jpg" },
  { title: "Upstate Steel", url: "upstate-steel", shortdesc: "Upstate Steel is one of the most recognizable brands in the Western New York industrial scene. We helped increase traffic and visibility.", logo: "images/work/upstate-steel-logo.png", fullpagedesktop: "images/screens/upstate-steel.jpg", fullpagemobile: "images/screens/upstate-steel-mobile.jpg" },
  { title: "Buffalo Auto Skins", url: "buffalo-auto-skins", shortdesc: "Buffalo Auto Skins is a premier Luxury Vinyl Wrap company. We built a distinctive site to showcase their unique work.", logo: "images/work/buffaloautoskins-logo.png", fullpagedesktop: "images/screens/buffaloautoskins.jpg", fullpagemobile: "images/screens/buffaloautoskins-mobile.jpg" },
  { title: "Switala Berner", url: "switala-berner", shortdesc: "A leader in Construction, Switala-Berner worked with Apprised to improve website performance and lead acquisition.", logo: "images/work/SwitalaBernerLogo.png", fullpagedesktop: "images/screens/switalaberner-desktop.jpg", fullpagemobile: "images/screens/switalaberner-mobile.jpg" },
  { title: "John Dugan", url: "mrdugan", shortdesc: "John Dugan has been a teacher & tutor for over 15 years. We built a new site and boosted his online presence.", logo: "images/work/mrdugan.png", fullpagedesktop: "images/screens/mrdugan-desktop.jpg", fullpagemobile: "images/screens/mrdugan-mobile.jpg" },
];

const Home = ({cases}) => ( 
  <Homepage cases={cases || []}/>
)

Home.getInitialProps = async ctx => {
  // Disable Next.js caching for this page
  if (ctx.res) {
    ctx.res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    ctx.res.setHeader('Pragma', 'no-cache');
    ctx.res.setHeader('Expires', '0');
  }
  
  let props = { cases: [] };
  try {
    // Construct the URL properly - only get featured case studies for homepage
    // Add timestamp to prevent caching
    const timestamp = Date.now();
    let apiUrl = `/api/cs?featured=true&_t=${timestamp}`;
    if (ctx.req) {
      // Server-side: construct from request
      const protocol = ctx.req.headers['x-forwarded-proto'] || (ctx.req.connection.encrypted ? 'https' : 'http');
      const host = ctx.req.headers.host;
      apiUrl = `${protocol}://${host}/api/cs?featured=true&_t=${timestamp}`;
    } else if (typeof window !== 'undefined') {
      // Client-side: use current origin
      apiUrl = `${window.location.origin}/api/cs?featured=true&_t=${timestamp}`;
    } else if (process.env.HOST) {
      // Fallback to env variable if set
      apiUrl = `${process.env.HOST}/api/cs?featured=true&_t=${timestamp}`;
    }
    
    console.log('Fetching case studies from:', apiUrl);
    
    const response = await fetch(apiUrl, {
      credentials: "include",
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
      },
    });

    console.log('API Response status:', response.status);
    
    if (response.ok) {
      const data = await response.json();
      const cases = data.cases || [];
      console.log('API returned cases:', cases.length);
      props = { cases: cases.length ? cases : STATIC_CASE_STUDIES_FALLBACK };
    } else {
      console.error('API response not OK:', response.status, response.statusText);
      const errorText = await response.text();
      console.error('Error response:', errorText);
      props = { cases: STATIC_CASE_STUDIES_FALLBACK };
    }
  } catch (error) {
    console.error("Error fetching case studies:", error);
    console.error("Error details:", error.message, error.stack);
    props = { cases: STATIC_CASE_STUDIES_FALLBACK };
  }

  if (props.cases === STATIC_CASE_STUDIES_FALLBACK) {
    console.log('Using static case studies fallback (MongoDB may be unavailable). Run MongoDB + `node seed-case-studies.js` for full data.');
  }
  console.log('getInitialProps returning cases:', props.cases.length);
  return props;
};

 
export default Home
