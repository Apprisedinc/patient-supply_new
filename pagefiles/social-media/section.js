import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col, Alert, Form, FormGroup, Label, Input, Button  } from 'reactstrap';
import axios from 'axios';
// import ReactGA from 'react-ga';
import ReactPixel from 'react-facebook-pixel';

// Modal Video
import ModalVideo from 'react-modal-video'

//Import Images
import modern01 from '../../images/smm/landing.jpg';
class Section extends Component {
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
                <section className="bg-half-170 d-table w-100" style={{ background: `url(${modern01})center center` }} id="home">
                        <div className="bg-overlay"></div>
                            <Container>
                                <Row className="align-items-center">
                                    <Col lg={4} md={{size:6, order:1}} xs={{order:2}} className=" pt-2 mt-sm-0 pt-sm-0">
                                        <div className=" bg-white shadow rounded p-4">
                                            <h5 className="mb-4">Start Your 1 Week Free Trial</h5>
                                                <Alert color="info" isOpen={this.state.Contactvisible} toggle={()=>{ this.setState({Contactvisible : !this.state.Contactvisible}) }}>
                                                    {this.state.message}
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
                                                        <a href="tel:7168170346"    onClick={() => {
                                                          ReactPixel.fbq('track', 'Contact'); } } className="btn btn-outline-primary">(716) 817-0346</a>
                                                    </Col>
                                                </Row>
                                            </Form>
                                        </div>
                                    </Col>

                                    <Col lg={{size:7, offset:1}} md={{size:6, order:2}} xs={{order:1}}>
                                        <div className="title-heading mt-4">
                                            <h1 className="heading title-dark text-white mb-3">Social Media Content Creation for only $197/mo </h1>
                                            <p className="para-desc para-dark text-light">Your social media content is a very important aspect of your brand experience. Apprised Marketing offers targeted social media content for your brand that perfectly aligns with your audience and their needs.</p>
                                            <div className="watch-video mt-4 pt-2">
                                                <a href="#about" className="btn btn-primary mb-2 mr-2">Learn More</a>
                                                <a href="#" onClick={this.openModal} className="video-play-icon watch title-dark text-light mb-2"><i className="mdi mdi-play play-icon-circle text-center d-inline-block mr-2 rounded-pill text-white title-dark position-relative play play-iconbar"></i> WATCH VIDEO</a>
                                                <ModalVideo channel='youtube' isOpen={this.state.isOpen} videoId='G6wKaXM3ryc' onClose={() => this.setState({isOpen: false})} />
                                            </div>
                                        </div>
                                    </Col>
                                </Row>
                            </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Section;
