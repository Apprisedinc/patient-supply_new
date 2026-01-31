import React from 'react'
import Portfolio from '../../pagefiles/case-studies'
import fetch from "isomorphic-unfetch";

// Static fallback when MongoDB is unavailable
const STATIC_CASE_STUDIES_FALLBACK = [
  { title: "SANY New York", url: "sany-new-york", shortdesc: "SANY New York is one of the most well known and growing industrial equipment suppliers in the US. Our team built a fully responsive website.", logo: "images/work/sany-new-york-logo.png", fullpagedesktop: "images/screens/sany-new-york.jpg", fullpagemobile: "images/screens/sany-new-york-mobile.jpg" },
  { title: "Upstate Steel", url: "upstate-steel", shortdesc: "Upstate Steel is one of the most recognizable brands in the Western New York industrial scene. We helped increase traffic and visibility.", logo: "images/work/upstate-steel-logo.png", fullpagedesktop: "images/screens/upstate-steel.jpg", fullpagemobile: "images/screens/upstate-steel-mobile.jpg" },
  { title: "Buffalo Auto Skins", url: "buffalo-auto-skins", shortdesc: "Buffalo Auto Skins is a premier Luxury Vinyl Wrap company. We built a distinctive site to showcase their unique work.", logo: "images/work/buffaloautoskins-logo.png", fullpagedesktop: "images/screens/buffaloautoskins.jpg", fullpagemobile: "images/screens/buffaloautoskins-mobile.jpg" },
  { title: "Switala Berner", url: "switala-berner", shortdesc: "A leader in Construction, Switala-Berner worked with Apprised to improve website performance and lead acquisition.", logo: "images/work/SwitalaBernerLogo.png", fullpagedesktop: "images/screens/switalaberner-desktop.jpg", fullpagemobile: "images/screens/switalaberner-mobile.jpg" },
  { title: "John Dugan", url: "mrdugan", shortdesc: "John Dugan has been a teacher & tutor for over 15 years. We built a new site and boosted his online presence.", logo: "images/work/mrdugan.png", fullpagedesktop: "images/screens/mrdugan-desktop.jpg", fullpagemobile: "images/screens/mrdugan-mobile.jpg" },
];

function Page ({cases}) {
  return (
  <Portfolio cases={cases || []}/>
)
  }

Page.getInitialProps = async ctx => {

    let props = { cases: [] };
    try {
      let apiUrl = "/api/cs";
      if (ctx.req) {
        const protocol = ctx.req.headers['x-forwarded-proto'] || (ctx.req.connection.encrypted ? 'https' : 'http');
        const host = ctx.req.headers.host;
        apiUrl = `${protocol}://${host}/api/cs`;
      } else if (typeof window !== 'undefined') {
        apiUrl = `${window.location.origin}/api/cs`;
      } else if (process.env.HOST) {
        apiUrl = process.env.HOST + "/api/cs";
      }
      
      const response = await fetch(apiUrl, {
        credentials: "include",
      });

      if (response.ok) {
        const data = await response.json();
        const cases = data.cases || [];
        props = { cases: cases.length ? cases : STATIC_CASE_STUDIES_FALLBACK };
      } else {
        props = { cases: STATIC_CASE_STUDIES_FALLBACK };
      }
    } catch (error) {
      console.error("Error fetching case studies:", error);
      props = { cases: STATIC_CASE_STUDIES_FALLBACK };
    }

  return props;
};


export default Page

