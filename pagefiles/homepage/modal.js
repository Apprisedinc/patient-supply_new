import React, { Component } from 'react';
import Link from 'next/link';
import { Alert, Container, Row, Col, Badge, Modal, ModalHeader, ModalBody, Form, FormGroup, Input, Button, Label } from "reactstrap";
import axios from 'axios';

import img from '../../images/packages/alacarte.jpg';
import client1 from "../../images/client/gabriellekistner.jpg";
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
          if (response.data.sent === true) {
            const after = document.querySelector('#trialform2 .form-after');
            const form = document.querySelector('#trialform2 .feature-form');
            if (after) after.classList.remove('d-none');
            if (form) form.classList.add('d-none');
          } else {
            this.setState({ message: response.data.message || "Something went wrong." });
          }
          this.setState({ Contactvisible: true });
        })
        .catch((err) => {
          if (preloader) preloader.classList.add('d-none');
          const msg = err.response?.data?.message || err.message || "Failed to send. Please try again or call us.";
          this.setState({ message: msg, Contactvisible: true });
        });
  }


    render() {
        return (
            <React.Fragment>
            <Modal isOpen={this.props.modal} role="dialog" autoFocus={true} centered={true} id="trialform2" className="wide-modal" tabindex="-1">

                    <div className="modal-content rounded shadow border-0">
                        <ModalHeader toggle={this.props.action}>
                            Get a Quick Quote
                        </ModalHeader>
                        <ModalBody className='p-0'>
                            <Row className='m-0 mr-1px'>
                    
                                <Col sm={{size:12, order: 1}} md={{size:12, order: 1}} className='p-4 bg-primary text-white'>
                                <div className={"form-after " + (this.props.Contactvisible ? '' : 'd-none')}>
                                    <Row className="justify-content-center">
                                        <Col lg={10} md={12} className="text-center">
                                            <div className="text-uppercase mt-4 h3">Thank You</div>
                                            <div className="text-capitalize mb-4 h4">We will contact you within 24 hours</div>
                                            <ResponsiveEmbed src='https://www.youtube.com/embed/DgpR-R7Dgrs' allowfullscreen />
                                        </Col>
                                    </Row>

                                    <Row>
                                        <Col md="12" className="text-center">
                                            <a href="tel:7168170346" className="btn btn-primary mt-4">Call Us</a>
                                        </Col>
                                    </Row>

                                </div>
                                <div className={"feature-form " + (this.props.Contactvisible ? 'd-none' : '')}>

                                <center><p>We love working with all types of businesses and entrpenneuers.  Get in touch below.</p></center>
                                <div className="content">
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
                                              <Input name="message" id="message" type="textarea" value={this.state.yourMessage} onChange={e => this.setState({ yourMessage: e.target.value })} className="form-control" placeholder="Message"/>

                                            </FormGroup>

                                            </Col>

                                        <Col lg="8" className="mb-0">
                                            <Button color="light" block>Submit Form</Button>

                                        </Col>
                                        <Col lg="4" className="mt-2 mb-0 mt-md-0">
                                          <a className="text-white w-100 btn btn-dark d-block" href="tel:7168170346"><i className="mdi mdi-phone"></i> Call Us</a>
                                        </Col>
                                    </Row>
                                </Form>
                                </div>
                            </div>
                            </Col>
                        </Row>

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
