import React, { Component } from 'react';
import Link from 'next/link';
import { Alert, Container, Row, Col, Badge, Modal, ModalHeader, ModalBody, Form, FormGroup, Input, Button, Label } from "reactstrap";
import axios from 'axios';

import ResponsiveEmbed  from 'react-responsive-embed'

//Import Image
import mobileNotification from "../../images/illustrator/Mobile_notification_SVG.svg";

class BlockContainer extends Component {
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
      this.openModal = this.openModal.bind(this);
      this.handleSubmit = this.handleSubmit.bind(this);
  }

  openModal() {
      this.setState({ isOpen: true })
  }

  handleSubmit(event) {
      event.preventDefault();
      document.getElementById('preloader').classList.remove('d-none');

        document.getElementById('preloader').classList.add('d-none');
        document.querySelector('#trialform4 .form-after').classList.remove('d-none');
        document.querySelector('#trialform4 .feature-form').classList.add('d-none');

        this.setState({Contactvisible : true});
  }

    render() {
        return (
            <React.Fragment>
            <Modal isOpen={this.props.modal} role="dialog" autoFocus={true} centered={true} id="trialform4" className="modal4" tabindex="-1">

                    <div className="modal-content rounded shadow border-0">
                        <ModalHeader toggle={this.props.action}>
                            Get a Quick Quote
                        </ModalHeader>
                        <ModalBody>
                            <div className={"form-after " + (this.props.Contactvisible ? '' : 'd-none')}>
                                <Row className="justify-content-center">
                                    <Col lg={10} md={12} className="text-center">
                                        <div className="text-uppercase mt-4 h3">Thank You</div>
                                        <div className="text-capitalize text-dark mb-4 h4">We will contact you within 24 hours</div>
                                        <ResponsiveEmbed src='https://www.youtube.com/embed/qrsvMxhUWww' allowfullscreen />
                                    </Col>
                                </Row>

                                <Row>
                                    <Col md="12" className="text-center">
                                        <a href="tel:7168170346" className="btn btn-primary mt-4">Call Us</a>
                                    </Col>
                                </Row>

                            </div>
                            <div className={"feature-form " + (this.props.Contactvisible ? 'd-none' : '')}>
                                <div className="content">
                                <Row>
                                  <Col>
                                  <p className="para-dark para-desc mb-0">Call us now at <a href="tel:7168170346" className="">(716) 817-0346</a> or write us to get a quote or more information about our services.</p>
                                  </Col>
                                </Row>
                                <Form onSubmit={this.handleSubmit}>
                                    <Row className="mt-4">
                                      <Col lg={6}>
                                          <FormGroup className="position-relative">
                                              <Label>Your Name <span className="text-danger"></span></Label>
                                              <i className="mdi mdi-account ml-3 icons"></i>
                                              <Input name="name" id="name" type="text" className="form-control pl-5" value={this.state.name}   onChange={e => this.setState({ name: e.target.value })} placeholder="Your Name" />
                                          </FormGroup>
                                      </Col>
                                      <Col lg={6}>
                                          <FormGroup className="position-relative">
                                              <Label>Your Email <span className="text-danger"></span></Label>
                                              <i className="mdi mdi-email ml-3 icons"></i>
                                              <Input name="email" id="email" type="email" className="form-control pl-5" value={this.state.email}   onChange={e => this.setState({ email: e.target.value })} placeholder="your@email.com" />
                                          </FormGroup>
                                      </Col>
                                      <Col lg={6}>
                                          <FormGroup className="position-relative">
                                              <Label>Your Phone <span className="text-danger"></span></Label>
                                              <i className="mdi mdi-phone ml-3 icons"></i>
                                              <Input name="phone" id="phone" type="tel" value={this.state.phone}   onChange={e => this.setState({ phone: e.target.value })} className="form-control pl-5" placeholder="(012) 345-6789"/>
                                          </FormGroup>
                                      </Col>
                                      <Col lg={6}>
                                          <FormGroup className="position-relative">
                                              <Label>Website / Social Media <span className="text-danger"></span></Label>
                                              <i className="mdi mdi-link ml-3 icons"></i>
                                              <Input name="link" id="link" type="text" value={this.state.link}   onChange={e => this.setState({ link: e.target.value })} className="form-control pl-5" placeholder="https://yourwebsite.com"/>
                                          </FormGroup>
                                      </Col>
                                      <Col lg={6}>
                                      <FormGroup >
                                        <Label>Service of interest? <span className="text-danger"></span></Label>
                                        <FormGroup check>
                                        <Label check>
                                          <Input type="checkbox" name="SEO"/>{' '}
                                          Search Engine Optimization
                                        </Label>
                                        </FormGroup>
                                        <FormGroup check>
                                        <Label check>
                                          <Input type="checkbox" name="SEO"/>{' '}
                                          Website Design & Development
                                        </Label>
                                        <Label check>
                                          <Input type="checkbox" name="Ads Management"/>{' '}
                                          Google Ads PPC Management
                                        </Label>
                                        <Label check>
                                          <Input type="checkbox" name="Ads Management"/>{' '}
                                          Paid Social Media Ads
                                        </Label>
                                        <Label check>
                                          <Input type="checkbox" name="Ads Management"/>{' '}
                                          Social Media Management
                                        </Label>
                                        </FormGroup>
                                      </FormGroup>

                                      </Col>
                                      <Col lg={6}>
                                      <FormGroup tag="fieldset">
                                          <Label>Montly Budget <span className="text-danger"></span></Label>
                                          <FormGroup check>
                                            <Label check>
                                              <Input type="radio" name="radio1" />{' '}
                                              $1000 - $3000
                                            </Label>
                                          </FormGroup>
                                          <FormGroup check>
                                            <Label check>
                                              <Input type="radio" name="radio1" />{' '}
                                              $3000 - $6000
                                            </Label>
                                          </FormGroup>
                                          <FormGroup check>
                                            <Label check>
                                              <Input type="radio" name="radio1" />{' '}
                                              $6000 - $10000
                                            </Label>
                                          </FormGroup>
                                          <FormGroup check>
                                            <Label check>
                                              <Input type="radio" name="radio1" />{' '}
                                              $10000 and up
                                            </Label>
                                          </FormGroup>
                                        </FormGroup>

                                      </Col>
                                        <Col lg="12" className="mb-0">
                                            <Button color="primary" block>Submit Form</Button>
                                        </Col>
                                    </Row>
                                </Form>
                                </div>
                            </div>
                        </ModalBody>
                    </div>

            </Modal>
            <div id="preloader" className="type2 d-none">
                <div id="status">
                    <div className="spinner">
                        <div className="double-bounce1"></div>
                        <div className="double-bounce2"></div>
                    </div>
                </div>
            </div>

            </React.Fragment>
        );
    }
}

export default BlockContainer;
