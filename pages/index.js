import React from 'react'
import Homepage from '../pagefiles/new-home'
import fetch from "isomorphic-unfetch";

const Home = ({cases}) => ( 
  <Homepage cases={cases || []}/>
)

Home.getInitialProps = async ctx => {
  let props = { cases: [] };
  try {
    // Construct the URL properly
    let apiUrl = "/api/cs";
    if (ctx.req) {
      // Server-side: construct from request
      const protocol = ctx.req.headers['x-forwarded-proto'] || (ctx.req.connection.encrypted ? 'https' : 'http');
      const host = ctx.req.headers.host;
      apiUrl = `${protocol}://${host}/api/cs`;
    } else if (typeof window !== 'undefined') {
      // Client-side: use current origin
      apiUrl = `${window.location.origin}/api/cs`;
    } else if (process.env.HOST) {
      // Fallback to env variable if set
      apiUrl = process.env.HOST + "/api/cs";
    }
    
    const response = await fetch(apiUrl, {
      credentials: "include",
      timeout: 10000, // 10 second timeout
    });

    if (response.ok) {
      const data = await response.json();
      props = { cases: data.cases || [] };
    }
  } catch (error) {
    console.error("Error fetching case studies:", error);
    props = { cases: [] };
  }

  return props;
};

 
export default Home
