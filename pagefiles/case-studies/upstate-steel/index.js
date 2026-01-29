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
import singleImg from "../../../images/work/upstate-steel-back.jpg";
import work1 from "../../../images/work/upstate-steel-4.jpg";
import work2 from "../../../images/work/upstate-steel-2.jpg";
import work3 from "../../../images/work/upstate-steel-3.jpg";
import work6 from '../../../images/work/UpState-Steel.jpg';

import myvideo from '../../../images/work/switala_VP8.webm';
import myvideo2 from '../../../images/work/switala.mp4';
import myimg from '../../../images/work/swit.jpg';

// Client Images
import client1 from '../../../images/work/upstate-steel-logo.png';

import laptop from '../../../images/work/laptop.png';
import mobile from '../../../images/work/phone.png';
import desktopimg from '../../../images/screens/upstate-steel.jpg';
import mobileimg from '../../../images/screens/upstate-steel-mobile.jpg';

import AOS from 'aos';

class PageWorkDetail extends Component {
    constructor(props) {
        super(props);
        this.state = {
            pathItems : [
                //id must required
                { id : 1, name : "Home", link : "/" },
                { id : 2, name : "Case Studies", link : "/case-studies" },
                { id : 3, name : "Upstate Steel" },
            ],
                counters : [
                  { type: "Increase",  title : "Conversion Rate", end : 92, postFix : "%", desc : "" , icon: "mdi mdi-call-made" },
                { type: "Increase", title : "Bids Won", end : 137, postFix : "%", desc : "" , icon: "mdi mdi-trending-up" },
                  { type: "Decrease", title : "Cost Per Conversion", end : 64, postFix : "%", desc : "", icon: "mdi mdi-trending-down" },
                ],
                aos: false,
                Contactvisible : false
            }
            this.handleSubmit = this.handleSubmit.bind(this);
        }

        handleSubmit(event) {
            event.preventDefault();
            this.setState({Contactvisible : true});
        }


        componentDidMount() {
            document.body.classList = "";
            window.addEventListener("scroll", this.scrollNavigation, true);

            if(!this.state.aos)  {
              AOS.init( {
              anchorPlacement: 'top-bottom',
              mirror: true,
              throttleDelay: 0
            });
              this.setState({
                  aos: true
              });

          }
            AOS.refresh();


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
                                    <h1 className="display-4 text-white mb-3">Upstate Steel </h1>
                                    <p className="para-desc mx-auto text-white">Upstate Steel is one of the most recognizable brands in the Western New York industrial scene. When they came to Apprised Marketing, their main goal was to increase traffic while gaining a responsive, user-friendly, and efficient website. Using responsive design, we built an on-brand website that allows potential customers to easily find what they need – from local customers to national customers.</p>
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

                                <Row>
                                    <Col md={4} className="mt-4 pt-2 px-0">
                                        <div className="work-details how-we-did-it rounded bg-light p-3">
                                            <h5 className="title border-bottom pb-3 mb-3">How We Did It:</h5>
                                            <ul className="list-unstyled feature-list text-muted mt-4">
                                                <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>Website Built by Apprised</li>
                                                <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>Lead Generation</li>
                                                <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>Goal Discovery & Planning</li>
                                                <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>SLIM</li>
                                            </ul>
                                        </div>
                                    </Col>

                                    <Col md={8} className="mt-3 pt-2 px-0 slick-active">
                                      <div className="site-screens" >
                                        <div className="site-screen-desktop"  data-aos="fade-up" data-aos-duration="800" data-aos-delay="100" style={{ backgroundImage: `url(${laptop})` }}>
                                          <div className="site-screen-desktop-inner" style={{ backgroundImage: `url(${desktopimg})` }}>
                                          </div>
                                        </div>
                                        <div className="site-screen-mobile"  data-aos="fade-left" data-aos-duration="800" data-aos-delay="100">
                                          <div className="site-screen-mobile-bg" style={{ backgroundImage: `url(${mobile})` }}>
                                          </div>
                                          <div className="site-screen-mobile-inner" style={{ backgroundImage: `url(${mobileimg})` }}>
                                          </div>
                                        </div>
                                      </div>
                                    </Col>

                          <Col md={12} className="mt-4 pt-2">
                                <Row>
                                    <Col md={8} className="mt-4 pt-2">
                                        <div className="work-details rounded bg-light p-4">
                                            <h5 className="title border-bottom pb-3 mb-3">Project Info :</h5>
                                            <dl className="row mb-0">
                                                <dt className="col-md-4 col-5">Client :</dt>
                                                <dd className="col-md-8 col-7 text-muted">Upstate Steel</dd>

                                                <dt className="col-md-4 col-5">Category :</dt>
                                                <dd className="col-md-8 col-7 text-muted">Web Development, SEO</dd>

                                                <dt className="col-md-4 col-5">Website :</dt>
                                                <dd className="col-md-8 col-7 text-muted">https://www.upstatesteel.com/</dd>

                                                <dt className="col-md-4 col-5">Location :</dt>
                                                <dd className="col-md-8 col-7 text-muted">Cheektowaga, NY</dd>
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
