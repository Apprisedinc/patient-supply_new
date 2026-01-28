// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col, Alert, Form, FormGroup, Button, Input, Label } from 'reactstrap';
import Link from 'next/link';
import axios from 'axios';

import bg from '../../images/contact-form.jpg';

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
        const fData = new FormData(event.target);

        document.getElementById('preloader').classList.remove('d-none');
        axios({
          method: "POST",
          url:"https://apprisedmarketing.com/inc/quote.php",
          data:  fData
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
              <section className="section contact-home" style={{ background: `url(${bg}) center center`, backgroundSize: `cover` }}>
              <div className="bg-overlay"></div>
                  <Container>
                      <Row className="align-items-center">
                          <Col lg="6" md="6">
                              <div className="section-title ">
                              <div className="title-heading ">
                                  <p className="h2 title-dark text-light mb-4">Start Working with Apprised Marketing.</p>
                                  <p className="text-light text-desc mb-0">Call us or write us to get a quote or more information about our services. Our team will answer you as soon as possible.</p>
                                  <div className="div-line my-4"></div>
                                  <div  className="mb-2">
                                      <Link href='/book'><Button color="light" >Book a Consultation</Button></Link>
                                  </div>

                                  <div className="contact-detail mt-3">
                                      <div className="icon mt-3 float-left">
                                          <i className="mdi mdi-email-variant text-white mdi-36px mr-3"></i>
                                      </div>
                                      <div className="content mt-3 overflow-hidden d-block">
                                          <p className="p title font-weight-bold text-white mb-0">Email</p>
                                          <a href="mailto:hello@apprisedmarketing.com" className="text-white h6">hello@apprisedmarketing.com</a>
                                      </div>
                                  </div>
                                  <div className="contact-detail mt-3">
                                      <div className="icon mt-3 float-left">
                                          <i className="mdi mdi-phone text-white mdi-36px mr-3"></i>
                                      </div>
                                      <div className="content mt-3 overflow-hidden d-block">
                                          <p className="p title font-weight-bold text-white mb-0">Phone</p>
                                          <a href="tel:7168170346" className="text-white h6">(716) 817-0346</a>
                                      </div>
                                  </div>

                              </div>

                              </div>
                          </Col>

                          <Col lg="6" md="6" className="mt-4 mt-sm-0 pt-2 pt-sm-0 ">
                              <div className="bg-white rounded p-4 shadow">
                                      <p className="h2 text-capitalize text-center">Get In Touch</p>
                                      <div className="div-line-2 my-4"></div>
                                      <Alert color="info" isOpen={this.state.Contactvisible} toggle={()=>{ this.setState({Contactvisible : !this.state.Contactvisible}) }}>
                                          Thank you. We will get back to you within 24 hours.
                                      </Alert>
                                      <Form onSubmit={this.handleSubmit}>
                                          <Row className="mt-4">
                                          <Col lg={6}>
                                              <FormGroup className="position-relative">
                                                  <i className="mdi mdi-account ml-3 icons"></i>
                                                  <Input name="name" id="name" type="text" className="form-control pl-5" value={this.state.name}   onChange={e => this.setState({ name: e.target.value })} placeholder="Your Name" />
                                              </FormGroup>
                                          </Col>
                                          <Col lg={6}>
                                              <FormGroup className="position-relative">
                                                  <i className="mdi mdi-email ml-3 icons"></i>
                                                  <Input name="email" id="email" type="email" className="form-control pl-5" value={this.state.email}   onChange={e => this.setState({ email: e.target.value })} placeholder="Your Email" />
                                              </FormGroup>
                                          </Col>
                                          <Col lg={6}>
                                              <FormGroup className="position-relative">
                                                  <i className="mdi mdi-phone ml-3 icons"></i>
                                                  <Input name="phone" id="phone" type="tel" value={this.state.phone}   onChange={e => this.setState({ phone: e.target.value })} className="form-control pl-5" placeholder="Your Phone"/>
                                              </FormGroup>
                                          </Col>
                                          <Col lg={6}>
                                              <FormGroup className="position-relative">
                                                  <i className="mdi mdi-link ml-3 icons"></i>
                                                  <Input name="link" id="link" type="text" value={this.state.link}   onChange={e => this.setState({ link: e.target.value })} className="form-control pl-5" placeholder="Website / Social Media"/>
                                              </FormGroup>
                                          </Col>
                                            <Col lg={6}>
                                            <FormGroup >
                                              <Label className="big">Service of interest? <span className="text-danger"></span></Label>
                                              <FormGroup check>
                                              <Label check>
                                                <Input type="checkbox" name="services[]" value="Search Engine Optimization"/>{' '}
                                                Search Engine Optimization
                                              </Label>
                                              <Label check>
                                                <Input type="checkbox" name="services[]" value="Website Design & Development"/>{' '}
                                                Website Design & Development
                                              </Label>
                                              <Label check>
                                                <Input type="checkbox" name="services[]" value="Google Ads PPC Management"/>{' '}
                                                Google Ads PPC Management
                                              </Label>
                                              <Label check>
                                                <Input type="checkbox" name="services[]" value="Paid Social Media Ads"/>{' '}
                                                Paid Social Media Ads
                                              </Label>
                                              <Label check>
                                                <Input type="checkbox" name="services[]" value="Social Media Management"/>{' '}
                                                Social Media Management
                                              </Label>
                                              </FormGroup>
                                            </FormGroup>

                                            </Col>
                                            <Col lg={6}>
                                            <FormGroup tag="fieldset">
                                                <Label className="big">Montly Budget <span className="text-danger"></span></Label>
                                                <FormGroup check>
                                                  <Label check>
                                                    <Input type="radio" name="budget" value="$350 - $649"/>
                                                    $350 - $649
                                                  </Label>
                                                </FormGroup>
                                                <FormGroup check>
                                                  <Label check>
                                                    <Input type="radio" name="budget" value="$650 - $999"/>
                                                    $650 - $999
                                                  </Label>
                                                </FormGroup>
                                                <FormGroup check>
                                                  <Label check>
                                                    <Input type="radio" name="budget" value="$1,000 - $2,499"/>
                                                    $1,000 - $2,499
                                                  </Label>
                                                </FormGroup>
                                                <FormGroup check>
                                                  <Label check>
                                                    <Input type="radio" name="budget" value="$2,500+"/>
                                                    $2,500+
                                                  </Label>
                                                </FormGroup>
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
