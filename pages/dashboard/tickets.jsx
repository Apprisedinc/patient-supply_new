"use strict";

import React, {useState} from "react";
import { Container } from "reactstrap";
import Layout from "../../components/Admin/layout";
import Content from "../../pagefiles/Admin/Tickets";
import { logout, withAuthSync } from "../../utils/auth";
import nextCookie from "next-cookies";
import fetch from "isomorphic-unfetch";

function Module({ token, tickets, users, reactive }) {
  const [mytickets, setMytickets] = useState(tickets);
  const [updating, setUpdating] = useState(false);
  const [updated, setUpdated] = useState(false);
  const [updateNetworkErrors, setUpdateNetworkErrors] = useState(false);

  const getUpdates = async (values) => {
    // Remove `profile updated` or `network errors` if there
    setUpdated(false);
    setUpdateNetworkErrors(false);

      if (values != {}) {
        // Put loading symbol on submit button
        setUpdating(true);

        try {
          // Send updates to API
          const response = await fetch("/api/ticket", {
            method: "POST",
            headers: {
              authorization: JSON.stringify({ token })
            },
            body: JSON.stringify(values)
          }).then(response => {
          if (response.status === 200) {
            return response;
          }
          // convert non-2xx HTTP responses into errors:
          const error = new Error(response.statusText);
          error.response = response;
          return Promise.reject(error);
        })
        .then(response => response.json())
        .then(data => {
          console.log(data.tickets);
         setMytickets(data.tickets);
          setUpdated(true);
          setUpdating(false);
        });
        } catch (err) {
          console.error(
            "You have an error in your code or there are network issues.",
            err
          );
          setUpdateNetworkErrors(true);
        }

        setUpdating(false);
      }

  };

  return (
  <Layout reactive={reactive} pageTitle="Tickets">
    <div className="content">
      <Container fluid>

        <Content tickets={mytickets} users={users} admin={reactive} getUpdates={getUpdates} />
      </Container>
    </div>
  </Layout>
);
}

Module.getInitialProps = async ctx => {
  // Grab user _id from auth cookie
  const { token } = nextCookie(ctx);

  try {
    // Construct the URL properly
    let apiUrl = "/api/ticket";
    if (ctx.req) {
      const protocol = ctx.req.headers['x-forwarded-proto'] || (ctx.req.connection.encrypted ? 'https' : 'http');
      const host = ctx.req.headers.host;
      apiUrl = `${protocol}://${host}/api/ticket`;
    } else if (typeof window !== 'undefined') {
      apiUrl = `${window.location.origin}/api/ticket`;
    } else if (process.env.HOST) {
      apiUrl = process.env.HOST + "/api/ticket";
    }
    
    // Ask for user data from profile API
    const response = await fetch(apiUrl, {
      credentials: "include",
      headers: {
        authorization: JSON.stringify({ token })
      }
    });

    if (response.ok) {
      // Insert profile data into props
      const props = await response.json();
      console.log(props);
      return props;
    } else {
      return logout();
    }
  } catch (err) {
    return logout();
  }
};


export default withAuthSync(Module);
