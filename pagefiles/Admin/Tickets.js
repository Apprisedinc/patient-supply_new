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
  Alert,
  Table,
  Button,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  CardTitle,
  Row,
  Col,
  Form,
  FormGroup,
  Label,
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  Input,
  Tooltip

} from "reactstrap";

import Link from "next/link";
import { Formik } from "formik";

// core components
import {
  dashboard24HoursPerformanceChart,
  dashboardEmailStatisticsChart,
  dashboardNASDAQChart,
} from "./variables/charts.js";

class Dashboard extends React.Component {
  constructor(props) {
  super(props);
    this.state = {
      filter: {
        status: "Open",
        category: "all",
        urgency: "all",
        user: "all",
      }
    };
  }

  formatTheDate = function (d) {
    var dat = new Date(d);
    return dat.toUTCString()
  }

  onSelect = e => {
    var nm = e.target.name;
    var vl = e.target.value;
    console.log(nm);
    var filter = this.state.filter;
    filter[[nm]] = vl;
    this.setState({
        filter: filter
    });
    console.log(this.state.filter);
    this.props.getUpdates(this.state.filter)
  }

  render() {
    return (
      <>
        <div className="content">
        <Row>
          <Col sm="8">
            <h2>{!(this.props.admin && this.props.admin!='false') && "Your "}Support Tickets</h2>
          </Col>
          <Col sm="4" className="text-right">
            <Link   href="/dashboard/tickets/open"><Button round color="success" ><i className="fa fa-circle"></i> Open a Ticket</Button></Link>

          </Col>
        </Row>
        {(this.props.admin && this.props.admin!='false') &&  <Form noValidate >
        <Row>
        <Col className="pr-1" md="3">
          <FormGroup>
            <label>Status</label>
            <select name="status" id="status" class="form-control"
            onChange={this.onSelect}
           >
              <option value="Open" selected>Open</option>
              <option value="Closed">Closed</option>
              <option value="all">All</option>
            </select>

          </FormGroup>
        </Col>
        <Col className="pr-1" md="3">
          <FormGroup>
            <label>Category</label>
            <select name="category" id="category" class="form-control" onChange={this.onSelect}
           >
              <option value="all" selected>All</option>
              <option value="Website" >Website</option>
              <option value="Emails">Emails</option>
              <option value="SEO">SEO</option>
              <option value="Social Media">Social Media</option>
              <option value="General Question">General Question</option>
              <option value="Other">Other</option>
            </select>

          </FormGroup>
        </Col>
        <Col className="pr-1" md="3">
          <FormGroup>
            <label>Urgency</label>
            <select name="urgency" id="urgency" class="form-control"   class="form-control" onChange={this.onSelect}
           >
              <option value="all" selected>All</option>
              <option value="Low" >Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </FormGroup>
        </Col>
        <Col className="  " md="3">
          <FormGroup>
            <label>User</label>
            <select name="user" id="user" class="form-control"   class="form-control" onChange={this.onSelect}   >
            <option value="all" selected>All</option>
           {this.props.users.map( (user) =>
             (<option value={user._id}>{user.name} ({user.username})</option>))
           }
            </select>
          </FormGroup>
        </Col>
        </Row>
        </Form>}
        <Row>
        {
          this.props.tickets.map( (ticket) =>
            (        <Col sm="6">
                    <Card className={ticket.status == "Closed" ? "ticket-closed  card-stats" : "card-stats"}>
                      <CardHeader>
                      <CardTitle className="h3 mb-2" tag="p">{ticket.status == "Closed" ? <><span className="text-danger small">[CLOSED]</span> ticket.title</> : ticket.title}
                        <span className="tiket-message-count">{ticket.messages+1}</span>
                      </CardTitle>

                      <Row>
                      <Col md="6" xs="6" >
                      <p className="font-italic ">{ticket.author.name} ({ticket.author .username})</p>

                      </Col>
                      <Col md="6" xs="6">
                        <p className="font-italic text-right">{ this.formatTheDate(ticket.dateAdded) }</p>

                      </Col>
                      </Row>

                      <Alert className="d-inline-block mr-2" color="secondary">{ticket.category}</Alert>
                      <Alert className="d-inline-block" color={ticket.urgency == "High" ? "danger" : (ticket.urgency == "Medium" ? "warning":"info")}>{ticket.urgency}</Alert>
                      </CardHeader>
                      <CardFooter>
                      <hr />

                        <a href={"/dashboard/tickets/view/"+ticket._id}><Button color="primary mr-2"><i class="fa fa-heart"></i> View Details</Button></a>


                      </CardFooter>
                    </Card>

                    </Col>
)

        )
      }

        </Row>



        </div>
      </>
    );
  }
}

export default Dashboard;
