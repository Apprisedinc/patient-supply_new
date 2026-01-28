// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col, Alert, Form, FormGroup, Button, Input, Label } from 'reactstrap';
import Link from 'next/link';
import axios from 'axios';

import bg from '../../images/1.jpg';

class ContactForm extends Component {

    constructor(props) {
        super(props);
        this.state = {
            name: '',
            email: '',
            phone: '',
            link: '',
            comments: '',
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
        axios({
          method: "POST",
          url:"https://apprisedmarketing.com/inc/quote.php",
          data:  this.state
        }).then((response)=>{
          if (response.data.sent === true){
            document.getElementById('preloader').classList.add('d-none');
          }else {
            this.state.message = response.data.message;
          }
          this.setState({Contactvisible : true});
        });
    }

    render() {
        return (
          <React.Fragment>
              <section className="section" style={{ background: `url(${bg}) center center` }}>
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
                                          <a href="tel:7168170346" className="text-white h6">(716) 817-0346</a>
                                      </div>
                                  </div>
                                  <a className="text-white mt-3 btn btn-light" href="tel:7168170346"><i className="mdi mdi-phone"></i> Call Now</a>

                              </div>

                              </div>
                          </Col>

                          <Col lg="6" md="6" className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                              <div className="bg-white rounded p-4 shadow">
                                  <h5 className="text-capitalize text-center">Get a Quote</h5>
                                      <Alert color="info" isOpen={this.state.Contactvisible} toggle={()=>{ this.setState({Contactvisible : !this.state.Contactvisible}) }}>
                                          Data sended successfully.
                                      </Alert>
                                      <Form onSubmit={this.handleSubmit}>
                                          <Row className="mt-4">
                                            <Col lg={6}>
                                                <FormGroup className="position-relative">
                                                    <Label>Your Name <span className="text-danger"></span></Label>
                                                    <i className="mdi mdi-account ml-3 icons"></i>
                                                    <Input name="name" id="name" type="text" className="form-control pl-5" value={this.state.name}   onChange={e => this.setState({ name: e.target.value })} placeholder="Your Name :" />
                                                </FormGroup>
                                            </Col>
                                            <Col lg={6}>
                                                <FormGroup className="position-relative">
                                                    <Label>Your Email <span className="text-danger"></span></Label>
                                                    <i className="mdi mdi-email ml-3 icons"></i>
                                                    <Input name="email" id="email" type="email" className="form-control pl-5" value={this.state.email}   onChange={e => this.setState({ email: e.target.value })} placeholder="Your email :" />
                                                </FormGroup>
                                            </Col>
                                            <Col lg={6}>
                                                <FormGroup className="position-relative">
                                                    <Label>Phone <span className="text-danger"></span></Label>
                                                    <i className="mdi mdi-phone ml-3 icons"></i>
                                                    <Input name="phone" id="phone" type="tel" value={this.state.phone}   onChange={e => this.setState({ phone: e.target.value })} className="form-control pl-5" placeholder="Phone"/>
                                                </FormGroup>
                                            </Col>
                                            <Col lg={6}>
                                                <FormGroup className="position-relative">
                                                    <Label>Website / Social Media <span className="text-danger"></span></Label>
                                                    <i className="mdi mdi-link ml-3 icons"></i>
                                                    <Input name="link" id="link" type="text" value={this.state.link}   onChange={e => this.setState({ link: e.target.value })} className="form-control pl-5" placeholder="Account link"/>
                                                </FormGroup>
                                            </Col>
                                            <Col lg={12}>
                                                <FormGroup className="position-relative">
                                                    <Label>Your Business Goals</Label>
                                                    <i className="mdi mdi-comment-text-outline ml-3 icons"></i>
                                                    <textarea name="comments" id="comments" rows="4" className="form-control pl-5" value={this.state.comments}   onChange={e => this.setState({ comments: e.target.value })} placeholder="Please describe the services you need:"></textarea>
                                                </FormGroup>
                                            </Col>

                                              <Col lg="12" className="mb-0">
                                                  <Button color="primary" block>Submit Form</Button>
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
