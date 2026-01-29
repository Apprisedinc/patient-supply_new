import React, { Component } from 'react';
import { Container, Row, Col, Form, FormGroup, Input, Button, Alert } from 'reactstrap';
import { ParallaxProvider } from 'react-scroll-parallax';
import axios from 'axios';

import blueprint from '../../images/conversion/blueprint-tradesman.png';

class FeatureDescription extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      email: '',
      phone: '',
      submitting: false,
      message: '',
      showAlert: false,
    };
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleSubmit(e) {
    e.preventDefault();
    const preloader = document.getElementById('preloader');
    if (preloader) preloader.classList.remove('d-none');

    this.setState({ submitting: true, showAlert: false });

    axios
      .post('/api/ghl-webhook', {
        name: this.state.name,
        email: this.state.email,
        phone: this.state.phone,
      })
      .then((res) => {
        if (preloader) preloader.classList.add('d-none');
        if (res.data.sent) {
          window.location.href = '/thank-you';
          return;
        }
        this.setState({
          submitting: false,
          message: res.data.message || 'Something went wrong.',
          showAlert: true,
        });
      })
      .catch((err) => {
        if (preloader) preloader.classList.add('d-none');
        const msg = err.response?.data?.message || err.message || 'Failed to submit. Please try again.';
        this.setState({ submitting: false, message: msg, showAlert: true });
      });
  }

  render() {
    return (
      <React.Fragment>
        <ParallaxProvider>
          <section id="learnmore" className="bg-white section ebook-section">
            <Container className="pb-0 mb-0 mt-0">
              <Row className="align-items-center">
                <Col xs="12" lg={{ size: 6, offset: 3 }} className="mb-2 ebook-header-col">
                  <div className="ebook-header-center">
                    <p className="h5 my-2 text-primary">FREE Website & Google Flowchart!</p>
                    <p className="h1 mb-2 ebook-heading-two-lines">
                      <span className="d-block">How to Generate Leads on Autopilot</span>
                      <span className="d-block">from Your Website!</span>
                    </p>
                    <p className="describe-text text-primary my-2">
                      Sign up now to get access to our step-by-step flow chart to grow your business up to 350%
                    </p>
                  </div>
                </Col>
                <Col lg={{ size: 10, offset: 1 }} xs={{ size: 12 }} className="ebook-download-box">
                  <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="300" className="circle circle-1" />
                  <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="600" className="circle circle-2" />
                  <div className="ebook-download ebook-stacked">
                    <div className="ebook-blueprint-wrap" data-aos="fade-in" data-aos-duration="900" data-aos-delay="0">
                      <img
                        src={blueprint}
                        className="img-fluid ebook-blueprint"
                        alt="Conversion driven website flowchart — Attract, Nurture, Convert"
                      />
                    </div>
                    <div className="ebook-form-wrap">
                      <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="200" className="circle" />
                      <div className="section-title ebook-form-inner ebook-form-custom">
                        <Alert
                          color={this.state.message && this.state.message.toLowerCase().includes('thanks') ? 'success' : 'info'}
                          isOpen={this.state.showAlert}
                          toggle={() => this.setState({ showAlert: false })}
                        >
                          {this.state.message}
                        </Alert>
                        <Form onSubmit={this.handleSubmit}>
                          <FormGroup>
                            <label className="ebook-form-label" htmlFor="ebook-name">Full Name</label>
                            <Input
                              id="ebook-name"
                              name="name"
                              type="text"
                              value={this.state.name}
                              onChange={(e) => this.setState({ name: e.target.value })}
                              placeholder="Your Name"
                              required
                              className="ebook-form-input"
                            />
                          </FormGroup>
                          <FormGroup>
                            <label className="ebook-form-label" htmlFor="ebook-phone">Phone</label>
                            <Input
                              id="ebook-phone"
                              name="phone"
                              type="tel"
                              value={this.state.phone}
                              onChange={(e) => this.setState({ phone: e.target.value })}
                              placeholder="Phone"
                              className="ebook-form-input"
                            />
                          </FormGroup>
                          <FormGroup>
                            <label className="ebook-form-label" htmlFor="ebook-email">Email *</label>
                            <Input
                              id="ebook-email"
                              name="email"
                              type="email"
                              value={this.state.email}
                              onChange={(e) => this.setState({ email: e.target.value })}
                              placeholder="your@email.com"
                              required
                              className="ebook-form-input"
                            />
                          </FormGroup>
                          <Button
                            type="submit"
                            color="primary"
                            block
                            className="ebook-form-btn"
                            disabled={this.state.submitting}
                          >
                            {this.state.submitting ? 'Sending…' : 'SEND ME MARKETING SECRETS'}
                          </Button>
                        </Form>
                      </div>
                    </div>
                  </div>
                </Col>
              </Row>
            </Container>
          </section>
        </ParallaxProvider>
      </React.Fragment>
    );
  }
}

export default FeatureDescription;
