import React from 'react'
import Homepage from '../pagefiles/new-home'
import fetch from "isomorphic-unfetch";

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
      console.log('API returned cases:', data.cases ? data.cases.length : 0);
      props = { cases: data.cases || [] };
    } else {
      console.error('API response not OK:', response.status, response.statusText);
      const errorText = await response.text();
      console.error('Error response:', errorText);
    }
  } catch (error) {
    console.error("Error fetching case studies:", error);
    console.error("Error details:", error.message, error.stack);
    props = { cases: [] };
  }

  console.log('getInitialProps returning cases:', props.cases.length);
  return props;
};

 
export default Home
