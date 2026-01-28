"use strict";

import React from "react";
import {
  Container,
  Table,
  Button,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  CardTitle,
  Row,
  Col,
} from "reactstrap";
import Layout from "../../../components/Admin/layout";
import Dash from "../../../pagefiles/Admin/Users";
import { logout, withAuthSync } from "../../../utils/auth";
import nextCookie from "next-cookies";
import fetch from "isomorphic-unfetch";
import Link from "next/link";

function Clients({ token, cases, reactive }) {
  return (
  <Layout reactive={reactive} pageTitle="Dashboard">
    <div className="content">
      <Container fluid>
        <div className="content">
        <Row>
          <Col sm="8">
            <h2>Pages</h2>
          </Col>
          <Col sm="4" className="text-right">
            <Link   href="/dashboard/pages/add"><Button round color="success" ><i className="fa fa-circle"></i> Add New Page</Button></Link>
          </Col>
        </Row>


        <Table  className="bg-white overflow-hidden">
          <thead className="text-primary">
            <th>
              Name
            </th>
            <th>
              Url
            </th>
            <th>
              Description
            </th>
            <th className="text-right">
              Actions
            </th>
          </thead>
          <tbody>
            {
              cases.map( (cstudy) =>
                (<tr>
                  <td>
                  {cstudy.title}
                  </td>
                  <td>
                  {cstudy.url}
                  </td>
                  <td>
                  {cstudy.shortdesc}
                  </td>
                  <td className="text-right">
                    <Link href={"/dashboard/pages/edit/"+cstudy._id} ><Button round color="primary" size="sm"><i className="fa fa-circle"></i> Edit</Button></Link>
                    <Button href={"/dashboard/pages/delete/"+cstudy._id} color="danger" size="sm"><i className="fa fa-heart"></i> Delete</Button>
                  </td>
                </tr>)

            )
          }
          </tbody>
          </Table>
        </div>

      </Container>
    </div>
  </Layout>
);
}
Clients.getInitialProps = async ctx => {
  // Grab user _id from auth cookie
  const { token, reactive } = nextCookie(ctx);
  if(reactive == "false" || reactive == false) {
    console.log('not reactive');
    return logout();
  }

  try {
    // Construct the URL properly
    let apiUrl = "/api/page";
    if (ctx.req) {
      const protocol = ctx.req.headers['x-forwarded-proto'] || (ctx.req.connection.encrypted ? 'https' : 'http');
      const host = ctx.req.headers.host;
      apiUrl = `${protocol}://${host}/api/page`;
    } else if (typeof window !== 'undefined') {
      apiUrl = `${window.location.origin}/api/page`;
    } else if (process.env.HOST) {
      apiUrl = process.env.HOST + "/api/page";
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


export default withAuthSync(Clients);
