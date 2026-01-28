// React Basic and Bootstrap
import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from 'reactstrap';
import Head from 'next/head'
import Nav from '../components/Layout/Topbar'
import Footer from '../components/Layout/Footer'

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
                    <title>404 - Apprised Marketing</title>
                    <link rel='icon' href='/favicon.ico' />
                  </Head>

                  <Nav />

                <div className="back-to-home rounded d-none d-sm-block">
                    <Link href="/" className="text-white rounded d-inline-block text-center"><i className="mdi mdi-home"></i></Link>
                </div>

                <section className="bg-home d-flex align-items-center">
                            <Container>
                                <Row className="justify-content-center">
                                    <Col lg={8} md={12} className="text-center">
                                        <img src={img404} className="img-fluid" alt="" />
                                        <div className="text-uppercase mt-4 display-3">Oh ! no</div>
                                        <div className="text-capitalize text-dark mb-4 error-page">Page Not Found</div>
                                    </Col>
                                </Row>

                                <Row>
                                    <Col md="12" className="text-center">
                                        <Link href="/" className="btn btn-primary mt-4 ml-2">Go To Home</Link>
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
