import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from "reactstrap";
import ScrollspyNav from './ScrollspyNav';

//Import Components
import SectionTitleLeft from "../../components/Shared/section-title-left";

// import images
import bg from '../../images/conversion/steps.jpg';
import step1 from '../../images/conversion/book.png';
import step2 from '../../images/conversion/book.png';
import step3 from '../../images/conversion/step-3.jpg';

class WhatWeDo extends Component {
    state = {
    }
    render() {
        return (
            <React.Fragment>

            <section className="section pt-5 elements-section" id="steps">
                  <Row className="">
                    <Col  lg={{size: "8"}} md="12" className="">
                      <Row className="align-items-center">
                        <Col lg={{size: "12"}} md="12" className="mt-3 mt-0">
                            <div className="section-title">
                                <p className="h1 display-1  mb-2 text-center ">NEXT STEPS</p>
                            </div>
                        </Col>
                      </Row>
                      <Row className="align-items-center single-step step-1" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="0">
                          <Col lg="2" xs="2" className="pl-0 num-col">
                            <p class='step-number'>1</p>
                          </Col>

                          <Col lg="4"  className="d-none d-lg-block">
                              <div className="position-relative">
                                  <div className="text-center text-md-left">
                                      <div className="step-image">
                                        <img src={step1} className="main-icon img-fluid" alt=""  />
                                      </div>

                                  </div>
                              </div>
                          </Col>

                          <Col lg={{size: "6", offset: 0}} md="6" xs="10" className="pl-lg-5  mt-0">
                              <div className="section-title">
                                  <p className="h3  mb-3 ">Free E-Book</p>
                                  <div className="step-image d-lg-none mb-3">
                                    <img src={step2} className="main-icon img-fluid" alt=""  />
                                  </div>

                                  <p className="step-desc ">Every page on your website should call out your Perfect Prospect, highlight there #1 pain point and show them how your business can solve their pain point. Do this and your website will grow your business. Get it wrong and your website will become a white elephant. It may look good, but it will be good for nothing.</p>
                                  <div className="mt-2">

                                  <ScrollspyNav
                                        scrollTargetIds={["learnmore"]}
                                        activeNavClass="active"
                                        scrollDuration="800"
                                        headerBackground="true"><a href="#learnmore" className="btn btn-light">Send Me Marketing Secrets </a>
              </ScrollspyNav>

                                  </div>
                              </div>
                          </Col>
                      </Row>
                      <Row className="align-items-center single-step step-2" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="300">
                          <Col lg="2" xs="2" className="pl-0 num-col">
                            <p class='step-number'>2</p>
                          </Col>

                          <Col lg="4"  className="d-none d-lg-block">
                              <div className="position-relative">
                                  <div className="text-center text-md-left">
                                      <div className="step-image">
                                        <img src={step2} className="main-icon img-fluid" alt=""  />
                                      </div>

                                  </div>
                              </div>
                          </Col>

                          <Col lg={{size: "6", offset: 0}} md="6" xs="10" className="pl-lg-5  mt-0">
                              <div className="section-title">
                                  <p className="h3  mb-3 ">Learn The Blueprint </p>
                                  <div className="step-image d-lg-none mb-3">
                                    <img src={step2} className="main-icon img-fluid" alt=""  />
                                  </div>

                                  <p className="step-desc ">Our FREE blueprint will show you step by step how you can double your leads in the next 30-60 days. Guaranteed.</p>
                                  <div className="mt-2">
                                  <Link href="/get-blueprint"><a className="btn btn-light ">Get My Free Marketing Plan</a></Link>
                                  </div>
                              </div>
                          </Col>
                      </Row>
                      <Row className="align-items-center single-step step-3" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="600">
                          <Col lg="2" xs="2" className="pl-0 num-col">
                            <p class='step-number'>3</p>
                          </Col>

                          <Col lg="4"  className="d-none d-lg-block">
                              <div className="position-relative">
                                  <div className="text-center text-md-left">
                                      <div className="step-image">
                                        <img src={step3} className="main-icon img-fluid" alt=""  />
                                      </div>

                                  </div>
                              </div>
                          </Col>

                          <Col lg={{size: "6", offset: 0}} md="6" xs="10" className="pl-lg-5  mt-0">
                              <div className="section-title">
                                  <p className="h3  mb-3 ">Book A Strategy Call </p>
                                  <div className="step-image d-lg-none mb-3">
                                    <img src={step3} className="main-icon img-fluid" alt=""  />
                                  </div>

                                  <p className="step-desc ">Speak to an expert and put your website against a Conversion Driven Website and learn how to get a ROI on your online marketing.</p>
                                  <div className="mt-2">
                                  <Link href="/book"><a className="btn btn-light ">Speak With an Expert Today</a></Link>

                                  </div>
                              </div>
                          </Col>
                      </Row>
                    </Col>
                    <Col  lg={{size: "4"}} md="12" className="steps-bg" style={{backgroundImage: "url("+bg+")"}}>

                    </Col>
                  </Row>

</section>

            </React.Fragment>
        );
    }
}

export default WhatWeDo;
