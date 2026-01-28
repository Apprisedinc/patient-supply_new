"use strict";

import React from "react";
import { Container } from "reactstrap";
import Layout from "../../components/Admin/layout";
import Dash from "../../pagefiles/Admin/Dashboard";
import Admin from "../../pagefiles/Admin/Admin";
import { withAuthSync } from "../../utils/auth";
import nextCookie from "next-cookies";
import fetch from "isomorphic-unfetch";

function Dashboard({ token, reactive }) {
  return ( <Layout reactive={reactive} pageTitle="Dashboard">
      <div className="content">
        <Container fluid>
          {(reactive && reactive!="false") ? <Admin/> : <Dash/>}
        </Container>
      </div>
    </Layout>
)};

export default withAuthSync(Dashboard);
