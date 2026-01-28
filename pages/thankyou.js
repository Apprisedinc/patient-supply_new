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

    constructor(props) {
        super(props);
        this.state = {

        }
    }

    render() {

        return (
            <React.Fragment>
                  <Head>
                    <title>Thank You - Apprised Marketing</title>
                    <link rel='icon' href='/favicon.ico' />
                  </Head>

                  <Nav />

                  <div className="back-to-home rounded d-none d-sm-block">
                      <Link href="/" className="text-white rounded d-inline-block text-center"><i className="mdi mdi-home"></i></Link>
                  </div>

                  <section className="bg-home d-flex align-items-center">
                              <Container>
                                  <Row className="justify-content-center">
                                      <Col lg={6} md={12} className="text-center">
                                          <div className="text-uppercase mt-4 display-3">Thank You</div>
                                          <div className="text-capitalize text-dark mb-4 h3">We will contact you within 24 hours</div>
                                          <ResponsiveEmbed src='https://www.youtube.com/embed/qrsvMxhUWww' allowfullscreen />


                                      </Col>
                                  </Row>

                                  <Row>
                                      <Col md="12" className="text-center">
                                          <a href="javascript:window.history.back();" className="btn btn-outline-primary mt-4 mr-2">Go Back</a>
                                          <a href="tel:123456" className="btn btn-primary mt-4">Call Us</a>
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
