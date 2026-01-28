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

import cyfe from "../../images/cyfe.png";


class Dashboard extends React.Component {
  render() {
    return (
      <>
        <div className="content">
        <Row>
          <Col lg="4" md="6" sm="6">
            <Card className="card-stats">
              <CardBody>
                <Row>
                  <Col md="4" xs="5">
                    <div className="icon-big text-center icon-warning">
                      <i className="nc-icon nc-globe text-warning" />
                    </div>
                  </Col>
                  <Col md="8" xs="7">
                    <div className="numbers">
                      <p className="card-category">freshwallpaint.com</p>
                      <CardTitle tag="p">Website</CardTitle>
                      <p />
                    </div>
                  </Col>
                </Row>
              </CardBody>
              <CardFooter>
                <hr />
                <a target="_blank" href="https://www.freshwallpaint.com/wp-admin/?autologin_code=FvCV6fbZOkzAB3s8gpWv9CC7hX81twHz"><button class="btn btn-outline-primary"><i class="fa fa-heart"></i> Log In To Admin Panel</button></a>
              </CardFooter>
            </Card>
          </Col>
          <Col lg="4" md="6" sm="6">
            <Card className="card-stats">
              <CardBody>
                <Row>
                  <Col md="4" xs="5">
                    <div className="icon-big text-center icon-warning">
                      <i className="nc-icon nc-favourite-28 text-primary" />
                    </div>
                  </Col>
                  <Col md="8" xs="7">
                    <div className="numbers">
                      <CardTitle tag="p">Review </CardTitle>
                      <p className="card-category">Generation System</p>
                    </div>
                  </Col>
                </Row>
              </CardBody>
              <CardFooter>
                <hr />
                <Link href="#"><button class="btn btn-outline-primary"><i class="fa fa-heart"></i> Login </button></Link>
              </CardFooter>
            </Card>
          </Col>

          <Col lg="4" md="6" sm="6">
            <Card className="card-stats">
              <CardBody>
                <Row>
                  <Col md="4" xs="5">
                    <div className="icon-big text-center icon-warning">
                      <i className="nc-icon nc-vector text-danger" />
                    </div>
                  </Col>
                  <Col md="8" xs="7">
                    <div className="numbers">
                      <p className="card-category">Get in Touch</p>
                      <CardTitle tag="p">Support</CardTitle>
                      <p />
                    </div>
                  </Col>
                </Row>
              </CardBody>
              <CardFooter>
                <hr />
                <Link href="/dashboard/tickets"><button class="btn btn-outline-primary"><i class="fa fa-heart"></i> Support Tickets</button></Link>
              </CardFooter>
            </Card>
          </Col>
        </Row>
        <iframe width="900" height="650" src="https://app.nearmeseo.ai/public/dashboard/shared/9knu6A3HWdmQKH9un/s/msh-AxEF2" frameborder="0" style={{ "border":0, "width":"100%","heigth":"950px"}} allowfullscreen></iframe>
       </div>
      </>
    );
  }
}

export default Dashboard;
