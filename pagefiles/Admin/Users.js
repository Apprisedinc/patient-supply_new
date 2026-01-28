/*!

=========================================================
* Paper Dashboard React - v1.2.0
=========================================================

* Product Page: https://www.creative-tim.com/product/paper-dashboard-react
* Copyright 2020 Creative Tim (https://www.creative-tim.com)

* Licensed under MIT (https://github.com/creativetimofficial/paper-dashboard-react/blob/master/LICENSE.md)

* Coded by Creative Tim

=========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

*/
import React, { useState } from "react";
// react plugin used to create charts
import { Line, Pie } from "react-chartjs-2";
// reactstrap components
import {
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
import { withAuthSync, logout } from "../../utils/auth";
import nextCookie from "next-cookies";
import fetch from "isomorphic-unfetch";

import Link from "next/link";


const Users = (users) =>  (
      <>
        <div className="content">
        <Row>
          <Col sm="8">
            <h2>Clients</h2>
          </Col>
          <Col sm="4" className="text-right">
            <Link   href="clients/add"><Button round color="success" icon><i className="fa fa-circle"></i> Add New Client</Button></Link>
          </Col>
        </Row>
        <Table  className="bg-white overflow-hidden">
          <thead className="text-primary">
            <th>
              username
            </th>
            <th>
              Name
            </th>
            <th className="text-right">
              Actions
            </th>
          </thead>
          <tbody>
            <tr>
              <td>
                client1
              </td>
              <td>
               Client Name 1
              </td>
              <td>
              </td>
              <td className="text-right">
                <Link href="/settings"><Button round color="primary" className="mr-2" size="sm"><i className="fa fa-circle"></i> Edit</Button></Link>
                <Link href="/settings"><Button round color="danger" size="sm"><i className="fa fa-heart"></i> Delete</Button></Link>
              </td>
            </tr>
            <tr>
              <td>
                client2
              </td>
              <td>
               Client Name 2
              </td>
              <td>
              </td>
              <td className="text-right">
                <Link href="/settings"><Button round color="primary" className="mr-2" size="sm"><i className="fa fa-circle"></i> Edit</Button></Link>
                <Link href="/settings"><Button round color="danger" size="sm"><i className="fa fa-heart"></i> Delete</Button></Link>
              </td>
            </tr>
            {
              users.map( (key,user) =>
                (<tr>
                  <td>
                  {user.username}
                  </td>
                  <td>
                  {user._id}
                  </td>
                  <td>
                  </td>
                  <td className="text-right">
                    <Button href="case-studies/edit/1" round color="primary" size="sm"><i className="fa fa-circle"></i> Edit</Button>
                    <Button href="case-studies/delete/1" color="danger" size="sm"><i className="fa fa-heart"></i> Delete</Button>
                  </td>
                </tr>)

            )
          }
          </tbody>
          </Table>
        </div>
      </>
    );

export default Users;
