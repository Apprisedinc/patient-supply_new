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
            <h2>SEO Pages</h2>
          </Col>
          <Col sm="4" className="text-right">
            <Link   href="pages/add"><Button round color="success" ><i className="fa fa-circle"></i> Add New Page</Button></Link>
          </Col>
        </Row>


        <Table  className="bg-white overflow-hidden">
          <thead className="text-primary">
            <th>
              Title
            </th>
            <th>
              Url
            </th>
            <th>
              Meta Description
            </th>
            <th className="text-right">
              Actions
            </th>
          </thead>
          <tbody>
            <tr>
              <td>
              Best Agency in Area
              </td>
              <td>
              /url-1
              </td>
              <td>Praesent egestas turpis orci, eget pulvinar orci suscipit eget. Aliquam ultricies vulputate metus et vulputate. Mauris hendrerit, nibh quis sagittis pharetra, tortor neque molestie felis, in dapibus diam elit eu nisl. Proin non auctor urna. Proin eros massa, venenatis quis ullamcorper eu, aliquam non mauris. Etiam pretium, metus in porttitor scelerisque, lectus turpis rutrum risus, a hendrerit eros sem et urna. Sed malesuada efficitur velit non dapibus. Nam non aliquet mi. Aenean vestibulum tellus eu sodales tempor. Aenean in dignissim tortor, a condimentum libero.</td>
              <td className="text-right">
                <Button href="pages/add" round color="primary" size="sm"><i className="fa fa-circle"></i> Edit</Button>
                <Button href="pages/add" color="danger" size="sm"><i className="fa fa-heart"></i> Delete</Button>
              </td>
            </tr>
            <tr>
              <td>
              Marketing Services in your state
              </td>
              <td>
              /page-2
              </td>
              <td>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut luctus lorem diam, id egestas libero eleifend vel. Vestibulum rutrum tincidunt justo, a faucibus libero aliquet laoreet. Vivamus tempor vestibulum rhoncus. Proin non erat a quam accumsan pretium. Nullam posuere hendrerit enim, eu dictum massa vulputate at. Aenean at turpis risus.</td>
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
