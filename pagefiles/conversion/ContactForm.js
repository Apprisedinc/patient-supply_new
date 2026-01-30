// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col, Alert, Form, FormGroup, Button, Input } from 'reactstrap';
import Link from 'next/link';
import axios from 'axios';
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';

import bg from '../../images/conversion/contact-bg.png';
import circle from '../../images/conversion/big-circle.svg';


class ContactForm extends Component {

    constructor(props) {
        super(props);
        this.state = {
            name: '',
            email: '',
            phone: '',
            yourMessage: '',
            message: 'Thank you. We will get back to you within 24 hours.',
            Contactvisible: false,
        };
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    handleSubmit(event) {
        event.preventDefault();
        const fData = new FormData(event.target);
        const object = {};
        fData.forEach((value, key) => {
            if (!Reflect.has(object, key)) { object[key] = value; return; }
            if (!Array.isArray(object[key])) object[key] = [object[key]];
            object[key].push(value);
        });

        const preloader = document.getElementById('preloader');
        if (preloader) preloader.classList.remove('d-none');

        axios.post('/api/contact', object)
            .then((response) => {
                if (preloader) preloader.classList.add('d-none');
                this.setState({
                    message: response.data.sent ? 'Thank you. We will get back to you within 24 hours.' : (response.data.message || 'Something went wrong.'),
                    Contactvisible: true,
                });
            })
            .catch((err) => {
                if (preloader) preloader.classList.add('d-none');
                const msg = err.response?.data?.message || err.message || 'Failed to send. Please try again or email us directly.';
                this.setState({ message: msg, Contactvisible: true });
            });
    }

    render() {
        return (
          <React.Fragment><ParallaxProvider>
              <section className="section " id="questions" style={{ backgroundImage: `url(${bg})` }}>
                  <div className="circles circle-1"></div>
                  <div className="circles circle-2"></div>

                  <Container>
                      <Row className="justify-content-center">
                          <Col lg="8" md="12">
                              <Parallax x={["20px", "-20px"]} >
                                  <img className="big-circle" src={circle} alt="" />
                              </Parallax>
                              <div className="section-title ">
                              <div className="title-heading text-center ">
                                  <p className="h1  text-white mb-4 questions-title">STILL GOT A FEW QUESTIONS?</p>
                                  <p className="text-light questions-desc mb-0">Book your 30 minute strategy call today to find out how a Sales Driven Website can explode your online marketing</p>
                                  <div className="mb-4">
                                      <Link href="tel:716-817-0346"><a className="btn btn-light mr-2">Give Us A Call Now</a></Link>
                                      <Link href="/book"><a className="btn btn-primary">Book a Call Now</a></Link>
                                  </div>

                                  <Alert color="info" isOpen={this.state.Contactvisible} toggle={() => this.setState({ Contactvisible: false })}>
                                      {this.state.message}
                                  </Alert>
                                  <Form onSubmit={this.handleSubmit} className="contact-questions-form">
                                      <Row>
                                          <Col md={6}>
                                              <FormGroup>
                                                  <Input name="name" type="text" value={this.state.name} onChange={e => this.setState({ name: e.target.value })} placeholder="Full Name" required className="form-control" />
                                              </FormGroup>
                                          </Col>
                                          <Col md={6}>
                                              <FormGroup>
                                                  <Input name="phone" type="tel" value={this.state.phone} onChange={e => this.setState({ phone: e.target.value })} placeholder="Phone" className="form-control" />
                                              </FormGroup>
                                          </Col>
                                          <Col md={12}>
                                              <FormGroup>
                                                  <Input name="email" type="email" value={this.state.email} onChange={e => this.setState({ email: e.target.value })} placeholder="Email" required className="form-control" />
                                              </FormGroup>
                                          </Col>
                                          <Col md={12}>
                                              <FormGroup>
                                                  <Input name="message" type="textarea" value={this.state.yourMessage} onChange={e => this.setState({ yourMessage: e.target.value })} placeholder="Message" className="form-control" rows="3" />
                                              </FormGroup>
                                          </Col>
                                          <Col md={12}>
                                              <Button color="primary" type="submit" block>Send a Message</Button>
                                          </Col>
                                      </Row>
                                  </Form>

                                  <ul className="list-unstyled social-media mb-0 mt-4">
                                    <li className="list-inline-item mr-1"><a href="https://www.facebook.com/ApprisedMarketing" className="" ><i className="mdi mdi-facebook" title="Facebook"></i></a></li>
                                    <li className="list-inline-item mr-1"><a href="https://www.instagram.com/apprised_marketing/" className="" ><i className="mdi mdi-instagram" title="Instagram"></i></a></li>
                                    <li className="list-inline-item mr-1"><a href="https://twitter.com/ApprisedAgency" className="" ><i className="mdi mdi-twitter" title="Twitter"></i></a></li>
                                  </ul>

                              </div>

                              </div>
                          </Col>
                      </Row>
                  
                  </Container>
              </section>
            </ParallaxProvider></React.Fragment>
        );
    }
}

export default ContactForm;
