import React, { Component } from 'react';
import { Container, Row, Col, Form, Input, FormGroup, Label, Alert } from "reactstrap";
import PricingBox from "../../components/Shared/pricing-box4";
import PricingBox2 from "../../components/Shared/pricing-box2";

//Import Containers
import SectionTitle from "../../components/Shared/section-title";

//Import Images
import customer from "../../images/customer/customer.png";

class Pricing extends Component {
    constructor(props) {
        super(props);
        this.state = {
            ticketVisible : false,
            pricings : [
                { id : 1, isActive: true, lg: 12, md: 12, title : "Lead Generation", price : 499, duration : "Per Month + Ad Spend", buttonText: "Get Started", btnLink: "",
                    features : [
                        {title : "Platforms:", subtitle: "Google Ads, Microsoft Ads"},
                        {title : "Review Calls:", subtitle: "Monthly"},
                        {title : "Account Access", subtitle: "Admin"},
                        {title : "Reporting", subtitle: "Yes"},
                        {title : "Advanced Reporting", subtitle: "Yes" },
                        {title : "Google Analytics", subtitle: "Yes"},
                        {title : "Goal Setting", subtitle: "Yes"},
                        {title : "Call & Conversion Tracking", subtitle: "Yes"},
                        {title : "Remarketing/Display Ads", subtitle: "Yes"},
                        {title : "Account Restructure", subtitle: "$249"},

                    ]
                },
            ],

        }
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    handleSubmit(event) {
        event.preventDefault();
        this.setState({ticketVisible : true})
    }

    render() {
        console.log(this.state.ticketVisible)
        return (
            <React.Fragment>
            <section className="section">
            <Container className="">

            {/* section title */}
            <SectionTitle title="We offer the best pricing" desc="Determine your setup fee and monthly management fee. Enter the type of your business, monthly ad budget, and preferred contract length to determine your costs." />

                <Row className="align-items-center">
                    <Col lg="6" md="5" xs="12" className="mt-4 pt-2">
                            <PricingBox pricings={this.state.pricings} action={this.props.action}/>
                    </Col>

                    <Col lg="6" md="7" xs="12" className="mt-4 pt-2">
                        <Alert color="info" isOpen={this.state.ticketVisible} toggle={()=>{ this.setState({ticketVisible : !this.state.ticketVisible}) }}>
                            Pricing details send successfully.
                        </Alert>
                        <Form onSubmit={this.handleSubmit} className="rounded shadow p-4 ml-lg-4">
                            <Row>
                                <Col md="6">
                                    <FormGroup>
                                        <Label>Select type of business:</Label>
                                        <select className="form-control custom-select"  id="package"  >
                                          <option value="lead">Lead Generation</option>
                                          <option value="ecommerce">Ecommerce</option>
                                        </select>
                                    </FormGroup>
                                </Col>

                                <Col md="6">
                                    <FormGroup>
                                        <Label>Select your term length:</Label>
                                        <select className="form-control custom-select"  id="termlength" >
                                          <option value="3">3-Month PPC</option>
                                          <option value="6">6-Month PPC</option>
                                          <option value="12">12-Month PPC</option>
                                        </select>
                                    </FormGroup>
                                </Col>

                                <Col md="12">
                                    <FormGroup>
                                    <Label>Please enter your monthly Ad Spend amount:</Label>


                                    <Input name="adspend" id="adspend" type="number" className="form-control" placeholder="3000" required/>
                                    </FormGroup>
                                </Col>

                            </Row>

                            <Row>
                            <div className="calculator-results">
                                <table className="table">
                                <thead className="thead-dark bg-primary">
                                  <tr>
                                    <th colSpan="2">Total Today</th>
                                  </tr>
                                </thead>
                                <tbody>
                                   <tr>
                                    <th colSpan="2" scope="row">You have selected the <span id="package-name">Lead Generation</span> package for <span id="package-duration">3 Months</span>.</th>
                                  </tr>
                                 <tr>
                                    <th scope="row">Management Fee: </th>
                                    <td id="management-fee">$499</td>
                                  </tr>
                                  <tr>
                                    <th scope="row">Restructure Fee: </th>
                                    <td id="restructure-fee">$549</td>
                                  </tr>
                                  <tr>
                                    <th scope="row">Grand Total Today: </th>
                                    <td id="grand-total">$1048</td>
                                  </tr>
                                </tbody>
                                </table>
                                </div>
                            </Row>

                            <Row>
                                <Col sm="12" className="text-center">
                                    <a href="#" onClick={this.props.action} className="btn btn-primary mx-auto">Submit Form</a>
                                </Col>
                            </Row>
                        </Form>
                    </Col>
                </Row>
            </Container>
            </section>
            </React.Fragment>
        );
    }
}

export default Pricing;
