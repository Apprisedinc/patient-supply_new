import React from 'react'
import Portfolio from '../../pagefiles/case-studies'
import fetch from "isomorphic-unfetch";

function Page ({cases}) {
  return (
  <Portfolio cases={cases}/>
)
  }

Page.getInitialProps = async ctx => {

    let props = { cases: [] };
    // Ask for user data from profile API
    try {
      // Construct the URL properly - use request host if available, otherwise use relative URL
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


export default Page

