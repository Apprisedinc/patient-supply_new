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
import React from "react";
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

import Link from "next/link";

// core components
import {
  dashboard24HoursPerformanceChart,
  dashboardEmailStatisticsChart,
  dashboardNASDAQChart,
} from "./variables/charts.js";

class Dashboard extends React.Component {
  render() {
    return (
      <>
        <div className="content">
        <Row>
          <Col sm="8">
            <h2>Case Studies</h2>
          </Col>
          <Col sm="4" className="text-right">
            <Link   href="case-studies/add"><Button round color="success" ><i className="fa fa-circle"></i> Add New Case Study</Button></Link>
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
            <tr>
              <td>
              Salon Sorella
              </td>
              <td>
              /salon-sorela
              </td>
              <td>Salon Sorella is a newly introduced and fast growing beauty salon located on Main St. in Clarence, New York. They offer a range of services such as women’s cuts, lash & hair extensions, and coloring.
              </td>
              <td className="text-right">
                <Button href="case-studies/add" round color="primary" size="sm"><i className="fa fa-circle"></i> Edit</Button>
                <Button href="case-studies/add" color="danger" size="sm"><i className="fa fa-heart"></i> Delete</Button>
              </td>
            </tr>
            <tr>
              <td>
              Switala Berner Construction
              </td>
              <td>
              /switala-berner
              </td>
              <td>Being a leader in Construction, Switala-Berner sought the help of Apprised to improve the performance of their website & lead acquisition efforts.</td>
              <td className="text-right">
                <Link  href="/case-studies/add"><Button round color="primary" size="sm"><i className="fa fa-circle"></i> Edit</Button></Link>
                <Button href="/case-studies/add" color="danger" size="sm"><i className="fa fa-heart"></i> Delete</Button>
              </td>
            </tr>
          </tbody>
          </Table>

        </div>
      </>
    );
  }
}

export default Dashboard;
