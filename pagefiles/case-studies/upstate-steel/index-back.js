// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col, Alert, Form, FormGroup, Input, Label, Button } from 'reactstrap';

//Import components
import PageBreadcrumb from "../../../components/Shared/page-breadcrumb";
import ContactForm from '../../homepage/ContactForm';
import CounterBox from "./counter-box";
import SectionTitle from "../../../components/Shared/section-title";

import Head from 'next/head'
import Nav from '../../../components/Layout/Topbar'
import Footer from '../../../components/Layout/Footer'




//Import Images
import singleImg from "../../../images/work/top.jpg";
import work1 from "../../../images/work/switala-4.jpg";
import work2 from "../../../images/work/switala-2.jpg";
import work3 from "../../../images/work/switala-3.jpg";
import work6 from '../../../images/work/top-pic.jpg';

import myvideo from '../../../images/work/switala_VP8.webm';
import myimg from '../../../images/work/swit.jpg';

// Client Images
import client1 from '../../../images/client/01.jpg';
import client2 from '../../../images/client/02.jpg';
import client3 from '../../../images/client/03.jpg';
import client4 from '../../../images/client/04.jpg';

class PageWorkDetail extends Component {
    constructor(props) {
        super(props);
        this.state = {
            pathItems : [
                //id must required
                { id : 1, name : "Home", link : "/" },
                { id : 2, name : "Case Studies", link : "/case-studies" },
                { id : 3, name : "Switala Berner Construction" },
            ],
                counters : [
                  { title : "Increase - Organic Traffic Growth", end : 563, postFix : "%", desc : "" , icon: "mdi mdi-call-made" },
                  { title : "Decrease - Cost Per Conversion", end : 497, postFix : "%", desc : "", icon: "mdi mdi-call-made" },
                    { title : "Increase - In Conversion Rate", end : 324, postFix : "%", desc : "" , icon: "mdi mdi-cash-usd-outline" },
                ],
            Contactvisible : false
        }
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    handleSubmit(event) {
        event.preventDefault();
        this.setState({Contactvisible : true});
    }


    componentDidMount() {
        window.addEventListener("scroll", this.scrollNavigation, true);
    }
     // Make sure to remove the DOM listener when the component is unmounted.
     componentWillUnmount() {
        window.removeEventListener("scroll", this.scrollNavigation, true);
     }

    scrollNavigation = () => {
        var doc = document.documentElement;
        var top = (window.pageYOffset || doc.scrollTop) - (doc.clientTop || 0);
        if (top > 80) {
            document.getElementById('topnav').classList.add('nav-sticky');
        }
        else {
            document.getElementById('topnav').classList.remove('nav-sticky');
        }
    }

    render() {

        return (
            <React.Fragment>
                {/* breadcrumb */}
                <Head>
                  <title>Case Studies - Apprised Marketing</title>
                  <link rel='icon' href='/favicon.ico' />
                </Head>

                <Nav/>
                {/* Work  */}
                <section className="section pb-0 ">
                </section>
                <section className="bg-half bg-half-100 d-table w-100" style={{ backgroundImage: `url(${singleImg})` }}>
                    <div className="bg-overlay bg-overlay-gradient-2"></div>
                    <Container>
                        <Row>
                            <Col xs="12">
                                <div className="title-heading text-center mt-0">
                                    <h1 className="display-4 text-white mb-3">Switala Berner Construction </h1>
                                    <p className="para-desc mx-auto text-white">Being a leader in Construction, Switala-Berner sought the help of Apprised to improve the performance of their website & lead acquisition efforts.</p>
                                    <Row className="justify-content-center" id="counter">
                                        <CounterBox counters={this.state.counters} />
                                    </Row>
                                    <div className="mt-4 pt-2">
                                        <a href="#info" className="btn btn-primary"><i className="mdi mdi-arrow-down mr-1"></i>Learn how</a>
                                    </div>

                                </div>
                            </Col>
                        </Row>
                    </Container>

                    </section>
                    <div className="position-relative">
                        <div className="shape overflow-hidden text-white">
                            <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
                            </svg>
                        </div>
                    </div>

                <section id="info" className="section pt-5">

                    <Container>
                        <Row className="justify-content-center">

                            <Col md={6} className="pt-2">
                                <div className="rounded p-4">
                                    <h2>Problem:</h2>
                                    <p className="text-muted font-italic mb-0"></p>
                                </div>

                            </Col>
                            <Col md={6} className="pt-2">
                                <div className="bg-primary  rounded p-4">
                                    <h2 className="text-white">Our Solution:</h2>
                                    <p className="text-white font-italic mb-0">After three months of working together, we were able to reduce the cost per lead by 497% while increasing conversion rates over 300% - and that was just the beginning. With campaign expansion and more optimization, we’ll see those numbers continue to improve month over month.  We also used our proven Local SEO Optimization techniques to increase organic traffic by 563% to ensure Switala-Berner Ranks #1 in there area for their services.</p>
                                </div>
                                </Col>
                            </Row>

                                <Row>
                                    <Col md={4} className="mt-4 pt-2 px-0">
                                        <div className="work-details rounded bg-light p-3">
                                            <h5 className="title border-bottom pb-3 mb-3">How We Did It:</h5>
                                            <ul className="list-unstyled feature-list text-muted mt-4">
                                                <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>Brand New Beautiful Website</li>
                                                <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>Advanced SEO Campaign</li>
                                                <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>Local SEO Campaign</li>
                                                <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>GMB Optimization</li>
                                            </ul>
                                        </div>
                                    </Col>

                                    <Col md={8} className="mt-3 pt-2 px-0">
                                      <video className="work-video" loop="loop" muted={true} poster={myimg} autoPlay="autoplay">
                                        <source src={myvideo} type="video/webm" />
                                        Video not playing? <a href={myvideo}>Download file</a> instead.
                                      </video>
                                    </Col>

                          <Col md={12} className="mt-4 pt-2">
                                <Row>
                                    <Col md={8} className="mt-4 pt-2">
                                        <div className="work-details rounded bg-light p-4">
                                            <h5 className="title border-bottom pb-3 mb-3">Project Info :</h5>
                                            <dl className="row mb-0">
                                                <dt className="col-md-4 col-5">Client :</dt>
                                                <dd className="col-md-8 col-7 text-muted">David Berner</dd>

                                                <dt className="col-md-4 col-5">Category :</dt>
                                                <dd className="col-md-8 col-7 text-muted">Web Development, SEO</dd>

                                                <dt className="col-md-4 col-5">Website :</dt>
                                                <dd className="col-md-8 col-7 text-muted">https://www.switalabernerconstruction.com</dd>

                                                <dt className="col-md-4 col-5">Location :</dt>
                                                <dd className="col-md-8 col-7 text-muted">East Amherst, NY</dd>
                                            </dl>
                                        </div>
                                    </Col>

                                    <Col md={4} className="mt-4 pt-2">
                                        <img src={work6} className="img-fluid rounded" alt="" />
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md={4} className="mt-4 pt-2">
                                        <img src={work2} className="img-fluid rounded" alt="" />
                                    </Col>

                                    <Col md={4} className="mt-4 pt-2">
                                        <img src={work3} className="img-fluid rounded" alt="" />
                                    </Col>
                                    <Col md={4} className="mt-4 pt-2">
                                        <img src={work1} className="img-fluid rounded" alt="" />
                                    </Col>
                                </Row>


                            </Col>
                            <Col lg="12" xs="12" className="mt-4">
                                <div className="bg-light rounded position-relative overflow-hidden m-2">
                                    <Row className="align-items-center">
                                        <Col lg="5" md="4">
                                            <img src={client4} className="img-fluid" alt=""/>
                                        </Col>

                                        <Col lg="7" md="8" className="mt-2 mt-sm-0">
                                            <div className="customer-testi p-4">
                                              <h6 className="text-primary font-weight-bold">David Berner <small className="text-muted d-block">Owner</small></h6>
                                              <ul className="list-unstyled mb-0">
                                                  <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                  <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                  <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                  <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                  <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                              </ul>
                                              <p className="text-muted h6 mb-0 font-italic">"Since partnering with Apprised Marketing my company has grown over 200% in the last year. They help me generate calls to our office every day using google paid ads and search engine optimization!  Thank you Apprised!"</p>
                                              </div>
                                        </Col>
                                    </Row>
                                </div>
                            </Col>

                        </Row>
                    </Container>
                </section>
                <ContactForm />
                <Footer/>

            </React.Fragment>
        );
    }
}
export default PageWorkDetail;
