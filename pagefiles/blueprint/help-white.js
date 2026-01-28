import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from "reactstrap";

//Import Components
import SectionTitleLeft from "../../components/Shared/section-title-left";

// import images
import client1 from '../../images/blueprint/client-1.jpg';
import case1 from '../../images/blueprint/case1.jpg';
import logo1 from '../../images/blueprint/logo1.png';
import client2 from '../../images/blueprint/client-2.jpg';
import case2 from '../../images/blueprint/case2.jpg';
import logo2 from '../../images/blueprint/logo2.png';
import client3 from '../../images/blueprint/client-3.jpg';
import case3 from '../../images/blueprint/case3.jpg';
import logo3 from '../../images/blueprint/logo3.png';
import client4 from '../../images/blueprint/client-4.jpg';
import case4 from '../../images/blueprint/case4.jpg';
import logo4 from '../../images/blueprint/logo4.png';

class WhatWeDo extends Component {
    state = {
    }
    render() {
        return (
            <React.Fragment>

            <section className="section pt-0 pb-0 blueprint-cases-section">
            <div className="bg-light py-5">
              <Container className="">
                  <Row className="align-items-center">
                    <Col lg={{size: "6", offset: 3}} md="6" className="">
                        <div className="section-title">
                            <p className="h1 mb-2 text-center ">CASE STUDIES</p>
                        </div>
                    </Col>
                  </Row>
                  </Container>
                  </div>
            <div className="bg-light pb-5">
              <Container className="">
                  <Row className="single-case">
                      <Col xs={{size: "12", order: 1, offset: 0}} className="">
                        <div className="section-title text-center ">
                            <p className="h6  mb-2 text-uppercase text-primary"  >CASE #1</p>
                            <p className="h1  mb-3 ">Buffalo's Best Flooring </p>
                        </div>

                      </Col>
                      <Col xs={{size: "12", order: 3, offset: 0}} lg={{size: "4", order: 1,  offset: 0}} className="mt-4 mt-lg-2">
                            <Row className="align-items-center single-case ">
                                <Col xs={{size: "5",offset: 0}} className="">
                                    <img src={client1} className="client-image img-fluid" alt=""  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="0"/>
                                </Col>
                                <Col xs={{size: "7", offset: 0}} className="">
                                  <div className="section-title  ">
                                      <p className="h4">Alexis Schlifke</p>
                                  </div>

                                </Col>
                            </Row>
                            <div className="mt-3 text-center">
                            <img src={logo1} className="client-logo  img-fluid" alt=""  data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200"/>
                            </div>

                            <div className="mt-3 mb-3 text-center">
                            <a href="#blueprintdownload" className="btn btn-primary "  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="300">Download The Blueprint </a>
                            </div>


                      </Col>
                      <Col xs={{size: "12", order: 2, offset: 0}} lg={{size: "8", order: 2,  offset: 0}} className="pl-lg-5">
                          <div className="position-relative">
                              <div className="text-center text-md-left">
                                    <img src={case1} className="rounded shadow-sm img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="0"/>

                              </div>

                          </div>
                      </Col>

                  </Row>
                  </Container>
                  </div>
            <div className=" py-5">
              <Container className="">
                  <Row className="single-case">
                      <Col xs={{size: "12", order: 1, offset: 0}} lg={{size: "12", order: 1,  offset: 0}} className="">
                        <div className="section-title text-center ">
                            <p className="h6  mb-2 text-uppercase text-primary"  >CASE #2</p>
                            <p className="h1  mb-3 ">FreshWallPaint </p>
                        </div>

                      </Col>
                      <Col xs={{size: "12", order: 2, offset: 0}} lg={{size: "8", order: 2,  offset: 0}} className="pl-lg-5">
                          <div className="position-relative">
                              <div className="text-center text-md-left">
                                    <img src={case2} className="rounded shadow-sm img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="0"/>

                              </div>

                          </div>
                      </Col>
                      <Col xs={{size: "12", order: 3, offset: 0}} lg={{size: "4", order: 3,  offset: 0}} className="mt-4 mt-lg-2">
                            <Row className="align-items-center single-case ">
                                <Col xs={{size: "5",offset: 0}} className="">
                                    <img src={client2} className="client-image img-fluid" alt=""  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="0"/>
                                </Col>
                                <Col xs={{size: "7", offset: 0}} className="">
                                  <div className="section-title  ">
                                      <p className="h4">Alexis Schlifke</p>
                                  </div>

                                </Col>
                            </Row>
                            <div className="mt-3 text-center">
                            <img src={logo2} className="client-logo  img-fluid" alt=""  data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200"/>
                            </div>

                            <div className="mt-3 mb-3 text-center">
                            <a href="#blueprintdownload" className="btn btn-primary "  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="300">Download The Blueprint </a>
                            </div>


                      </Col>

                  </Row>
                </Container>
              </div>
            <div className="bg-light py-5">
              <Container className="">
                  <Row className="single-case">
                      <Col xs={{size: "12", order: 1, offset: 0}} className="">
                        <div className="section-title text-center ">
                            <p className="h6  mb-2 text-uppercase text-primary"  >CASE #3</p>
                            <p className="h1  mb-3 ">Buffalo Auto Skins </p>
                        </div>

                      </Col>
                      <Col xs={{size: "12", order: 3, offset: 0}} lg={{size: "4", order: 1,  offset: 0}} className="mt-4 mt-lg-2">
                            <Row className="align-items-center single-case ">
                                <Col xs={{size: "5",offset: 0}} className="">
                                    <img src={client3} className="client-image img-fluid" alt=""  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="0"/>
                                </Col>
                                <Col xs={{size: "7", offset: 0}} className="">
                                  <div className="section-title  ">
                                      <p className="h4">Austin Weil</p>
                                  </div>

                                </Col>
                            </Row>
                            <div className="mt-3 text-center">
                            <img src={logo3} className="client-logo  img-fluid" alt=""  data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200"/>
                            </div>

                            <div className="mt-3 mb-3 text-center">
                            <a href="#blueprintdownload" className="btn btn-primary "  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="300">Download The Blueprint </a>
                            </div>


                      </Col>
                      <Col xs={{size: "12", order: 2, offset: 0}} lg={{size: "8", order: 2,  offset: 0}} className="pl-lg-5">
                          <div className="position-relative">
                              <div className="text-center text-md-left">
                                    <img src={case3} className="rounded shadow-sm img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="0"/>

                              </div>

                          </div>
                      </Col>

                  </Row>
                  </Container>
                  </div>
            <div className=" py-5">
              <Container className="">
                  <Row className="single-case">
                      <Col xs={{size: "12", order: 1, offset: 0}} lg={{size: "12", order: 1,  offset: 0}} className="">
                        <div className="section-title text-center ">
                            <p className="h6  mb-2 text-uppercase text-primary"  >CASE #4</p>
                            <p className="h1  mb-3 ">Mr. Dugan </p>
                        </div>

                      </Col>
                      <Col xs={{size: "12", order: 2, offset: 0}} lg={{size: "8", order: 2,  offset: 0}} className="pl-lg-5">
                          <div className="position-relative">
                              <div className="text-center text-md-left">
                                    <img src={case4} className="rounded shadow-sm img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="0"/>

                              </div>

                          </div>
                      </Col>
                      <Col xs={{size: "12", order: 3, offset: 0}} lg={{size: "4", order: 3,  offset: 0}} className="mt-4 mt-lg-2">
                            <Row className="align-items-center single-case ">
                                <Col xs={{size: "5",offset: 0}} className="">
                                    <img src={client4} className="client-image img-fluid" alt=""  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="0"/>
                                </Col>
                                <Col xs={{size: "7", offset: 0}} className="">
                                  <div className="section-title  ">
                                      <p className="h4">John Dugan</p>
                                  </div>

                                </Col>
                            </Row>
                            <div className="mt-3 text-center">
                            <img src={logo4} className="client-logo  img-fluid" alt=""  data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200"/>
                            </div>

                            <div className="mt-3 mb-3 text-center">
                            <a href="#blueprintdownload" className="btn btn-primary "  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="300">Download The Blueprint </a>
                            </div>


                      </Col>

                  </Row>
                </Container>
              </div>


</section>

            </React.Fragment>
        );
    }
}

export default WhatWeDo;
