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
          Contactvisible : false,
          isOpen: false,
      }
      this.openModal = this.openModal.bind(this);
      this.handleSubmit = this.handleSubmit.bind(this);
  }

  openModal(e) {
      e.preventDefault();
      this.setState({ isOpen: !this.state.isOpen })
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
        document.getElementById('preloader').classList.add('d-none');

        if (response.data.sent == true){
          document.querySelector('#trialform2 .form-after').classList.remove('d-none');
          document.querySelector('#trialform2 .feature-form').classList.add('d-none');
        }else {
          this.state.message = response.data.message;
        }
        this.setState({Contactvisible : true});
      });
  }


    render() {
        return (
            <React.Fragment>
            <Modal isOpen={this.props.modal} role="dialog" autoFocus={true} centered={true} id="" className="" tabindex="-1">
                    <div className="modal-content rounded shadow border-0">
                        <ModalHeader toggle={this.props.action} className="text-center">
                            <p className="text-center">Submit Form</p>
                        </ModalHeader>
                        <ModalBody className='text-center'>
                            <Link href="/book"><Button color="primary">Book a Consultation</Button></Link>
                            <p class="h4 ">or</p>
                            <a className="text-white btn btn-dark" onClick={this.openModal} href="#"><i className="mdi mdi-letter"></i> Fill the form</a>
                        </ModalBody>
                    </div>

            </Modal>
            <Modal isOpen={this.state.isOpen} role="dialog" autoFocus={true} centered={true} id="trialform2" className="wide-modal" tabindex="-1">

                    <div className="modal-content rounded shadow border-0">
                        <ModalHeader toggle={this.openModal}>
                            Get a Quick Quote
                        </ModalHeader>
                        <ModalBody className='p-0'>
                            <Row className='m-0 mr-1px'>
                              <Col sm={{size:12, order: 2}} md={{size:5, order: 1}} className="modal-left-bg p-4 py-3" style={{ backgroundImage: `url(${img})`, backgroundSize: "cover" }} >
                                  <div className="bg-overlay"></div>

                                  <div className="section-title ">
                                  <div className="title-heading ">
                                      <p className="text-light  h4 mb-0">Lets explode your Growth <i className="rocket-mover d-inline-block mdi mdi-rocket mdi-36px"> </i></p>
                                      <div className="mt-2 white-line"></div>
                                      <div className="customer-testi mt-4 ">
                                          <p className="text-white  small font-italic">Working with Apprised Marketing has really helped our websites overall appearance and functionality. Hudson and his team took the time to learn about our business and what we wanted out of a new website. With over 200 products on our new website they were able to develop a user friendly layout to help our customers find exactly what they are looking for.</p>
                                          <div>
                                          <img src={client1} className="img-fluid avatar avatar-small mt-3 rounded-pill mx-auto shadow float-left mr-2" alt=""/>
                                          <div className="float-left ml-3">
                                            <ul className="list-unstyled  mb-0 ">
                                                <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                            </ul>
                                            <p className="text-white h6 ">Gabrielle Kistner</p>
                                            <p className="text-white h6 mb-0"><small className="text-white-50">Kistner Concrete</small></p>
                                          </div>
                                          </div>
                                      </div>

                                  </div>

                                  </div>

                              </Col>
                                <Col sm={{size:12, order: 1}} md={{size:7, order: 2}} className='p-4 bg-primary text-white'>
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

                                <center><p>We love working with all types of businesses and entrpenneuers.  Get in touch below.</p></center>
                                <div className="content">
                                <Alert color="info" isOpen={this.state.Contactvisible} toggle={()=>{ this.setState({Contactvisible : !this.state.Contactvisible}) }}>
                                    {this.state.message}
                                 </Alert>
                                <Form onSubmit={this.handleSubmit}>
                                    <Row className="mt-4">
                                    <Col lg={6}>
                                        <FormGroup className="position-relative">
                                            <i className="mdi mdi-account ml-3 icons text-dark"></i>
                                            <Input name="name" id="name" type="text" className="form-control pl-5" value={this.state.name}   onChange={e => this.setState({ name: e.target.value })} placeholder="Your Name" />
                                        </FormGroup>
                                    </Col>
                                    <Col lg={6}>
                                        <FormGroup className="position-relative">
                                            <i className="mdi mdi-email ml-3 icons text-dark"></i>
                                            <Input name="email" id="email" type="email" className="form-control pl-5" value={this.state.email}   onChange={e => this.setState({ email: e.target.value })} placeholder="Your Email" />
                                        </FormGroup>
                                    </Col>
                                    <Col lg={6}>
                                        <FormGroup className="position-relative">
                                            <i className="mdi mdi-phone ml-3 icons text-dark"></i>
                                            <Input name="phone" id="phone" type="tel" value={this.state.phone}   onChange={e => this.setState({ phone: e.target.value })} className="form-control pl-5" placeholder="Your Phone"/>
                                        </FormGroup>
                                    </Col>
                                    <Col lg={6}>
                                        <FormGroup className="position-relative">
                                            <i className="mdi mdi-link ml-3 icons text-dark"></i>
                                            <Input name="link" id="link" type="text" value={this.state.link}   onChange={e => this.setState({ link: e.target.value })} className="form-control pl-5" placeholder="Website / Social Media"/>
                                        </FormGroup>
                                    </Col>
                                      <Col lg={6}>
                                      <FormGroup >
                                        <Label className="big">Service of interest? <span className="text-danger"></span></Label>
                                        <FormGroup check>
                                        <Label check>
                                          <Input type="checkbox" name="services[]" value="Website Design & Development"/>{' '}
                                          Website Design & Development
                                        </Label>
                                        <Label check>
                                          <Input type="checkbox" name="services[]" value="Search Engine Optimization"/>{' '}
                                          Search Engine Optimization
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
                                        <Col lg="8" className="mb-0">
                                            <Button color="light" block>Submit Form</Button>

                                        </Col>
                                        <Col lg="4" className="mt-2 mb-0 mt-md-0">
                                          <a className="text-white btn btn-dark d-block" href="tel:7168170346"><i className="mdi mdi-phone"></i> Call Now</a>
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
