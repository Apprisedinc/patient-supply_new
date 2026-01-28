// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col, Alert, Form, FormGroup, Button, Input, Label } from 'reactstrap';
import Link from 'next/link';
import axios from 'axios';
//import ReactGA from 'react-ga';
import ReactPixel from 'react-facebook-pixel';

import bg from '../../images/1.jpg';

class ContactForm extends Component {

    constructor(props) {
        super(props);
        this.state = {
            fname: '',
            lname: '',
            email: '',
            phone: '',
            mailSent: false,
            error: null,
            isOpen: false,
            message: "Thank you. We will get back to you within 24 hours.",
            Contactvisible : false
        }

        this.handleSubmit = this.handleSubmit.bind(this);
    }

    handleSubmit(event) {
        event.preventDefault();
        document.getElementById('preloader').classList.remove('d-none');
        ReactPixel.fbq('track', 'StartTrial', {
            value: 1,
          });
        axios({
          method: "POST",
          url:"https://apprisedmarketing.com/inc/smm.php",
          data:  this.state
        }).then((response)=>{
          if (response.data.sent === true){
            document.getElementById('preloader').classList.add('d-none');
      //      this.history.pushState(null, 'login');
            window.location.href = "https://form.jotform.com/201225705033138";
          }else {
            this.state.message = response.data.message;
          }
          this.setState({Contactvisible : true});
        });
    }

    render() {
        return (
          <React.Fragment>
              <section className="section" id="contact" style={{ background: `url(${bg}) center center` }}>
              <div className="bg-overlay"></div>
                  <Container>
                      <Row className="align-items-center">
                          <Col lg="6" md="6">
                              <div className="section-title ">
                              <div className="title-heading ">
                                  <h4 className="title title-dark text-light mb-4">Start working with Apprised Marketing.</h4>
                                  <p className="text-light para-dark para-desc mb-0">Call us or write us to get a quote or more information about our services. Our team will answer you as soon as possible.</p>
                                  <div className="contact-detail mt-3">
                                      <div className="icon mt-3 float-left">
                                          <i className="mdi mdi-email-variant text-white mdi-36px mr-3"></i>
                                      </div>
                                      <div className="content mt-3 overflow-hidden d-block">
                                          <h4 className="title font-weight-bold text-white mb-0">Email</h4>
                                          <a href="mailto:hello@apprisedmarketing.com" className="text-white h6">hello@apprisedmarketing.com</a>
                                      </div>
                                  </div>
                                  <div className="contact-detail mt-3">
                                      <div className="icon mt-3 float-left">
                                          <i className="mdi mdi-phone text-white mdi-36px mr-3"></i>
                                      </div>
                                      <div className="content mt-3 overflow-hidden d-block">
                                          <h4 className="title font-weight-bold text-white mb-0">Phone</h4>
                                          <a href="tel:7168170346"    onClick={() => {
                                            ReactPixel.fbq('track', 'Contact'); } } className="text-white">(716) 817-0346</a>
                                      </div>
                                  </div>
                                  <a className="text-white mt-3 btn btn-light"  onClick={() => {
                                    ReactPixel.fbq('track', 'Contact'); } } href="tel:7168170346"><i className="mdi mdi-phone"></i> Call Now</a>

                              </div>

                              </div>
                          </Col>

                          <Col lg="6" md="6" className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                              <div className="bg-white rounded p-4 shadow">
                                  <h5 className="text-capitalize text-center">Start Your 1 Week Free Trial</h5>
                                      <Alert color="info" isOpen={this.state.Contactvisible} toggle={()=>{ this.setState({Contactvisible : !this.state.Contactvisible}) }}>
                                          Data sended successfully.
                                      </Alert>
                                      <Form onSubmit={this.handleSubmit} className="" method="POST">
                                          <Row>
                                              <Col md={12}>
                                                  <FormGroup className="position-relative">
                                                      <Label>First Name <span className="text-danger">*</span></Label>
                                                      <i className="mdi mdi-account ml-3 icons"></i>
                                                      <Input type="text" className="form-control pl-5" placeholder="First Name" name="fname"      value={this.state.fname}   onChange={e => this.setState({ fname: e.target.value })} required />
                                                  </FormGroup>
                                              </Col>
                                              <Col md={12}>
                                                  <FormGroup className="position-relative">
                                                      <Label>Last Name <span className="text-danger">*</span></Label>
                                                      <i className="mdi mdi-account ml-3 icons"></i>
                                                      <Input type="text" className="form-control pl-5" placeholder="Last Name" name="lname"      value={this.state.lname}   onChange={e => this.setState({ lname: e.target.value })} required />
                                                  </FormGroup>
                                              </Col>
                                              <Col md={12}>
                                                  <FormGroup className="position-relative">
                                                      <Label>Email <span className="text-danger">*</span></Label>
                                                      <i className="mdi mdi-email ml-3 icons"></i>
                                                      <Input type="email" className="form-control pl-5" placeholder="Your Email" name="email" value={this.state.email}   onChange={e => this.setState({ email: e.target.value })} required />
                                                  </FormGroup>
                                              </Col>
                                              <Col md={12}>
                                                  <FormGroup className="position-relative">
                                                      <Label>Phone <span className="text-danger">*</span></Label>
                                                      <i className="mdi mdi-phone ml-3 icons"></i>
                                                      <Input type="tel" className="form-control pl-5" placeholder="Your Phone" name="phone" value={this.state.phone}   onChange={e => this.setState({ phone: e.target.value })} required />
                                                  </FormGroup>
                                              </Col>
                                              <Col md={12}>
                                                  <Button color="primary" className="w-100">Start Free Trial</Button>
                                              </Col>
                                              <Col lg={12} className="mt-2 text-center">
                                                  <h6>or Call Us</h6>
                                                  <a  onClick={() => {
                                                    ReactPixel.fbq('track', 'Contact'); } } href="tel:7168170346" className="btn btn-outline-primary">(716) 817-0346</a>
                                              </Col>
                                          </Row>
                                      </Form>
                              </div>
                          </Col>
                      </Row>
                  </Container>
              </section>
            </React.Fragment>
        );
    }
}

export default ContactForm;
