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
import singleImg from "../../../images/work/militaryholidaycardchallenge.jpg";
import work1 from "../../../images/work/militaryholidaycardchallenge-3.jpg";
import work2 from "../../../images/work/militaryholidaycardchallenge-4.jpg";
import work3 from "../../../images/work/militaryholidaycardchallenge-2.jpg";
import work6 from '../../../images/work/militaryholidaycardchallenge-1.jpg';

import myvideo from '../../../images/work/militaryholidaycardchallenge.webm';
import myvideo2 from '../../../images/work/militaryholidaycardchallenge.mp4';
import myimg from '../../../images/work/militaryholidaycardchallenge-1.jpg';

// Client Images
import client1 from '../../../images/work/militaryholidaycardchallenge.png';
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
                  { type: "Increase", title : "Website Traffic", end : 489, postFix : "%", desc : "" , icon: "mdi mdi-call-made" },
                  {  title : "Cards Sent", end : 240, postFix : "k+", desc : "", icon: "mdi mdi-call-made" },
                    { title : "In Their Industry", end : 1, postFix : "st", desc : "" , icon: "mdi mdi-cash-usd-outline" },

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
                                    <h1 className="display-4 text-white mb-3">Holiday Cards For Our Military Challenge </h1>
                                    <p className="para-desc mx-auto text-white">Holiday Cards For Our Military Challenge is a non-profit organization which sends personalized cards to our deployed U.S. troops. Since 2003, Dr. Laura Landerman-Garber has dedicated her free time to sending over 240,000+ cards to our troops.</p>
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
                                    <p className="text-muted font-italic mb-0">Holiday Cards For Our Military Challenge contacted Apprised Marketing looking to improve their website and online presence.</p>
                                </div>

                            </Col>
                            <Col md={6} className="pt-2">
                                <div className="bg-primary  rounded p-4">
                                    <h2 className="text-white">Our Solution:</h2>
                                    <p className="text-white font-italic mb-0">After a few short weeks, we were able to completely revive Holiday Cards for Our Military Challenge’s website. We took an old HTML based model and substituted it with a new, dynamic site. By doing this, we increased their website traffic by 489%.</p>
                                </div>
                                </Col>
                            </Row>

                                <Row>
                                    <Col md={4} className="mt-4 pt-2 px-0">
                                        <div className="work-details how-we-did-it rounded bg-light p-3">
                                            <h5 className="title border-bottom pb-3 mb-3">How We Did It:</h5>
                                            <ul className="list-unstyled feature-list text-muted mt-4">
                                                <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>Brand New Website</li>
                                                <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>Local SEO Optimization</li>
                                                <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>High Tempo Landing Page Testing</li>
                                                <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>Social Media Management</li>
                                                <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>User Friendly Website Dashboard</li>
                                                <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>User Friendly Chat Bot</li>
                                            </ul>
                                        </div>
                                    </Col>

                                    <Col md={8} className="mt-3 pt-2 px-0">
                                    <video className="work-video" loop="loop" muted={true} poster={myimg} autoPlay="autoplay">
                                      <source src={myvideo} type="video/webm" />
                                      <source src={myvideo2} type="video/mp4" />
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
                                                <dd className="col-md-8 col-7 text-muted">Laura Landerman-Garber</dd>

                                                <dt className="col-md-4 col-5">Category :</dt>
                                                <dd className="col-md-8 col-7 text-muted">Web Development, SEO, SMM</dd>

                                                <dt className="col-md-4 col-5">Website :</dt>
                                                <dd className="col-md-8 col-7 text-muted">militaryholidaycardchallenge.com</dd>

                                                <dt className="col-md-4 col-5">Location :</dt>
                                                <dd className="col-md-8 col-7 text-muted">Hollis, New Hampshire</dd>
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
                                        <Col lg="4" md="4" className="bg-secondary case-logo">
                                            <img src={client1} className="img-fluid" alt=""/>
                                        </Col>

                                        <Col lg="8" md="8" className="mt-2 mt-sm-0">
                                            <div className="customer-testi p-4">
                                              <h6 className="text-primary font-weight-bold">Laura Landerman-Garber <small className="text-muted d-block">President</small></h6>
                                              <ul className="list-unstyled mb-0">
                                                  <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                  <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                  <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                  <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                  <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                              </ul>
                                              <p className="text-muted h6 mb-0 font-italic">" "</p>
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
