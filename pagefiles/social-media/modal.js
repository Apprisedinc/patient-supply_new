import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col, Badge, Modal, ModalHeader, ModalBody, Form, FormGroup, Input, Button, Label } from "reactstrap";
import axios from 'axios';
// import ReactGA from 'react-ga';
import ReactPixel from 'react-facebook-pixel';


//Import Image
import mobileNotification from "../../images/illustrator/Mobile_notification_SVG.svg";

class BlockContainer extends Component {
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
      this.openModal = this.openModal.bind(this);
      this.handleSubmit = this.handleSubmit.bind(this);
  }

  openModal() {
      this.setState({ isOpen: true })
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
            <Modal isOpen={this.props.modal} role="dialog" autoFocus={true} centered={true} id="trialform" tabindex="-1">

                    <div className="modal-content rounded shadow border-0">
                        <ModalHeader toggle={this.props.action}>
                            Start Your 1 Week Free Trial
                        </ModalHeader>
                        <ModalBody>
                            <div className="feature-form">
                                <div className="content">
                                <Row>
                                  <Col>
                                  <p className="para-dark para-desc mb-0">Call us now at <a  onClick={() => {
                                    ReactPixel.fbq('track', 'Contact'); } } href="tel:7168170346" className="">(716) 817-0346</a> or write us to get a quote or more information about our services.</p>
                                  </Col>
                                </Row>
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
                                            <a href="tel:7168170346"   onClick={() => {
                                              ReactPixel.fbq('track', 'Contact'); } } className="btn btn-outline-primary">(716) 817-0346</a>
                                        </Col>
                                    </Row>
                                </Form>
                                </div>
                            </div>
                        </ModalBody>
                    </div>

            </Modal>
            </React.Fragment>
        );
    }
}

export default BlockContainer;
