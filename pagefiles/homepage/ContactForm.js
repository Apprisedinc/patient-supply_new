// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col, Alert, Form, FormGroup, Button, Input, Label } from 'reactstrap';
import Link from 'next/link';
import axios from 'axios';

import bg from '../../images/new-homepage/contact.jpg';

class ContactForm extends Component { 

    constructor(props) {
        super(props);
        this.state = { 
            name: '',
            email: '',
            phone: '',
            yourMessage: '',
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
        const fData = new FormData(event.target);
        var object = {};
        fData.forEach((value, key) => {
            if (!Reflect.has(object, key)) { object[key] = value; return; }
            if (!Array.isArray(object[key])) object[key] = [object[key]];
            object[key].push(value);
        });

        const preloader = document.getElementById('preloader');
        if (preloader) preloader.classList.remove('d-none');

        axios.post("/api/contact", object)
          .then((response) => {
            if (preloader) preloader.classList.add('d-none');
            this.setState({
              message: response.data.sent ? "Thank you. We will get back to you within 24 hours." : (response.data.message || "Something went wrong."),
              Contactvisible: true,
            });
          })
          .catch((err) => {
            if (preloader) preloader.classList.add('d-none');
            const msg = err.response?.data?.message || err.message || "Failed to send. Please try again or email us directly.";
            this.setState({ message: msg, Contactvisible: true });
          });
    }

    render() {
        return (
          <React.Fragment>
              <section className="section apprised-contact" style={{ background: `url(${bg}) center center`, backgroundSize: `cover` }}>
                  <Container>
                      <Row className="align-items-end">
                          <Col lg="6" md="6">
                              <div className="section-title ">
                              <div className="title-heading ">
                                  <p className="h3  text-white text-uppercase mb-3">Start Working with Apprised Marketing.</p>
                                  <p className="text-light text-desc mb-0">Call us or write us to get a quote or more information about our services. Our team will answer you as soon as possible.</p>
                                  <div className="div-line my-4"></div>
                                  <div className="contact-detail mt-3">
                                      <div className="icon float-left">
                                          <i className="mdi mdi-email-variant text-white mr-3"></i>
                                      </div>
                                      <div className="content overflow-hidden d-block">
                                          <a href="mailto:hello@apprisedmarketing.com" className="text-white h6">hello@apprisedmarketing.com</a>
                                      </div>
                                  </div>
                                  <div className="contact-detail mt-3">
                                      <div className="icon float-left">
                                          <i className="mdi mdi-phone text-white mr-3"></i>
                                      </div>
                                      <div className="content overflow-hidden d-block">
                                          <a href="tel:7168170346" className="text-white h6">(716) 817-0346</a>
                                      </div>
                                  </div>
                                  <div  className="mt-2">
                                      <Link href='/book'><Button color="light" outline className="w-100">Book an Appointment</Button></Link>
                                  </div>


                              </div>

                              </div>
                          </Col>

                          <Col lg="6" md="6" className="mt-4 mt-sm-0 pt-2 pt-sm-0 ">
                              <div className="px-lg-4">
                                      <p className="h3 text-uppercase text-center text-white">Get In Touch</p>
                                      <div className="div-line-2 my-4"></div>
                                      <Alert color="info" isOpen={this.state.Contactvisible} toggle={()=>{ this.setState({Contactvisible : !this.state.Contactvisible}) }}>
                                          {this.state.message}
                                      </Alert>
                                      <Form onSubmit={this.handleSubmit}>
                                          <Row className="mt-4">
                                          <Col lg={6}>
                                              <FormGroup className="position-relative">
                                                  <Input name="name" id="name" type="text" className="form-control " value={this.state.name}   onChange={e => this.setState({ name: e.target.value })} placeholder="Full Name" />
                                              </FormGroup>
                                          </Col>
                                          <Col lg={6}>
                                              <FormGroup className="position-relative">
                                                  <Input name="phone" id="phone" type="tel" value={this.state.phone}   onChange={e => this.setState({ phone: e.target.value })} className="form-control " placeholder="Phone"/>
                                              </FormGroup>
                                          </Col>

                                          <Col lg={12}>
                                              <FormGroup className="position-relative">
                                                  <Input name="email" id="email" type="email" className="form-control " value={this.state.email}   onChange={e => this.setState({ email: e.target.value })} placeholder="Email" />
                                              </FormGroup>
                                          </Col>
                                            <Col lg={12}>
                                            <FormGroup >
                                              <Input name="message" id="message" type="textarea" value={this.state.yourMessage}   onChange={e => this.setState({ yourMessage: e.target.value })} className="form-control" placeholder="Message"/>

                                            </FormGroup>

                                            </Col>

                                              <Col lg="12" className="mb-0">
                                                  <Button color="primary" block>Send a Message</Button>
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
