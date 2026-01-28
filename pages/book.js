// React Basic and Bootstrap
import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from 'reactstrap';
import Head from 'next/head'
import Nav from '../components/Layout/Topbar'
import Footer from '../components/Layout/Footer'
import ResponsiveEmbed  from 'react-responsive-embed'

// import images
import img404 from '../images/404.png';

class PageError extends Component {
    componentDidMount() {
      document.getElementById('topnav').classList.add('nav-sticky');
    }
    constructor(props) {
        super(props);
        this.state = {

        }
    }

    render() {

        return (
            <React.Fragment>
                  <Head>
                    <title>Book Your Free Strategy Call - Apprised Marketing</title>
                    <link rel='icon' href='/favicon.ico' />
                  </Head>

                  <Nav />

                  <section className="border-bottom d-table w-100 bg-half bg-primary " id="">
                          <div className="circles">
                            <div className="circle-1">
                            </div>
                            <div className="circle-2">
                            </div>
                            <div className="circle-3">
                            </div>
                          </div>
                          <div className="home-center">
                              <div className="home-desc-center">
                                  <Container>
                                      <Row className="align-items-center">
                                      <Col lg="12" md="12" >
                                          <div className="text-center">
                                              <p className="h4 text-white">Book Your Free Strategy Call</p>
                                              <p className="h6 mb-5 pb-4 text-center text-white">Book a Call Using Calendar Below <br/> (please wait a few seconds for it to load)</p>
                                          </div>
                                      </Col>
                                      </Row>
                                  </Container>
                              </div>
                          </div>
                      </section>
                      <div className="position-relative">
                          <div className="shape overflow-hidden text-white">
                              <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
                              </svg>
                          </div>
                      </div>

                  <section className="position-relative pb-5 d-flex align-items-center calendly-form">
                              <Container>
                                  <Row className="justify-content-center">
                                      <Col lg={10} md={12} className="text-center">
                                      <div class="calendly-inline-widget" data-url="https://calendly.com/apprised-marketing/web-design-scale-session" style={{}}><iframe src="https://calendly.com/apprised_marketing/scale?embed_domain=apprisedmarketing.com&amp;embed_type=Inline&amp;primary_color=844cb0" width="100%" height="100%" frameborder="0"></iframe>
                                      </div></Col>
                                  </Row>

                                  <Row>
                                      <Col md="12" className="text-center">
                                          <a href="javascript:window.history.back();" className="btn btn-outline-primary mt-4 mr-2">Go Back</a>
                                          <a href="tel:7168170346" className="btn btn-primary mt-4">Call Us</a>
                                      </Col>
                                  </Row>
                              </Container>
                  </section>
                <Footer />

            </React.Fragment>
        );
    }
}
export default PageError;
