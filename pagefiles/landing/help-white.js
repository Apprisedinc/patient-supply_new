import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from "reactstrap";

//Import Components
import SectionTitleLeft from "../../components/Shared/section-title-left";

// import images
import clients1 from '../../images/landing/white-clients-1.png';
import white1 from '../../images/landing/white-image-1.png';
import white2 from '../../images/landing/white-image-2.png';
import white3 from '../../images/landing/white-image-3.png';
import white4 from '../../images/landing/white-image-4.png';
import whitedots1 from '../../images/landing/white-dots-1.png';
import img3 from '../../images/smm/posts-2.png';
import img4 from '../../images/app/classic04.png';

class WhatWeDo extends Component {
    state = {
        features1 : [
            { title : "Keep a consistent, professional brand image" },
            { title : "Gain greater brand awareness" },
            { title : "Increase consumer engagement and conversions" },
            { title : "Publish valuable content regularly" },
            { title : "Maximise your ROI" },
            { title : "Increase the frequency and quantity of your posts" },
            { title : "Review progress via monthly reports" },
        ],
    }
    render() {
        return (
            <React.Fragment>

            <section className="section pt-5 white-section">
              <Container className="">
                  <Row className="align-items-center">
                      <Col lg={{size: "6", offset: 0}} md="6" className="mt-3 mt-0">
                          <div className="section-title">
                              <p className="h1 title mb-3 ">Turn leads into clients with the right website </p>
                              <p className="para-desc ">Get a professional, modern accountant website that makes it easy for prospective clients to learn about your firm and services, book appointments and more. Attractive, customizable designs and a drag-and-drop editor make it easy to manage and update your website.</p>
                              <div className="mt-2">
                              <a href="#" onClick={this.props.action} className="">Learn More </a>
                              </div>
                          </div>
                      </Col>
                      <Col lg="6" md="6" className="pl-5">
                          <div className="position-relative">
                              <div className="text-center text-md-left">
                                  <div className="">
                                    <img src={clients1} className=" img-fluid" alt=""  data-aos="slide-left" data-aos-duration="1000" data-aos-delay="0"/>

                                  </div>

                              </div>
                          </div>
                      </Col>

                  </Row>
              </Container>

                <Container className="">
                    <Row className="align-items-center">
                        <Col lg="6" md="6">
                            <div className="white-left white-left-1 position-relative">
                                  <img src={whitedots1} className="white-dots white-dots-1 mover" alt=""/>
                                  <div className="white-image white-image-2">
                                    <img src={white1} className=" img-fluid" alt=""  data-aos="fade-right" data-aos-duration="1000" data-aos-delay="0"/>

                                  </div>
                                  <img src={white2} className="white-image white-image-3 img-fluid" alt=""  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="400"/>
                            </div>
                        </Col>

                        <Col lg="6" md="6" className="mt-0 mt-sm-0">
                            <div className="section-title">
                                <h1 className="title mb-3 ">See how you stack up </h1>
                                <p className="para-desc ">Get the data you need to make informed decisions about your marketing budget and strategy with easy-to-understand analytics reports. At a glance, you can compare and contrast the performance of individual marketing channels, monitor website activity and more</p>
                                <div className="mt-4">
                                <a href="#" onClick={this.props.action} className="btn btn-primary">Plans & Pricing </a>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>

                <Container className="">
                    <Row className="align-items-center">
                        <Col lg={{size: "6", offset: 0}} md="6" className="mt-3 mt-0">
                            <div className="section-title">
                                <p className="h1 title mb-3 ">Save time scheduling appointments</p>
                                <p className="para-desc ">Get more appointments — and spend less time on the phone scheduling them — by making it easy for your clients to schedule appointments right from your website. With Scheduling, you can manage all of your appointments with one dashboard.</p>
                                <div className="mt-3">
                                <a href="#" onClick={this.props.action} className=" ">Learn More </a>
                                </div>
                                <div className="mt-4">
                                <a href="#" onClick={this.props.action} className="btn btn-primary">Plans & Pricing </a>
                                </div>
                            </div>
                        </Col>
                        <Col lg="6" md="6" className="">
                            <div className="position-relative">
                                <div className="text-center text-md-left">
                                    <div className="white-image-4">
                                      <img src={white3} className="white-image img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="0"/>
                                    </div>

                                </div>
                            </div>
                        </Col>

                    </Row>
                    <Row className="align-items-top">
                        <Col lg="6" md="6">
                            <div className="white-left white-left-5 position-relative">
                                  <img src={white4} className="white-image white-image-5 img-fluid" alt=""  data-aos="fade-right" data-aos-duration="1000" data-aos-delay="0"/>
                            </div>
                        </Col>

                        <Col lg="6" md="6" className="mt-5 mt-sm-5">
                            <div className="section-title">
                                <h1 className="title mb-3 ">Ready-to-go accountant forms </h1>
                                <p className="para-desc ">Get ready-to-go accountant forms for your website that sync with the CRM. All forms are easy to edit or customize. It includes forms for things like free consultations, scheduling appointments, capturing feedback and more.</p>
                                <div className="mt-4">
                                <a href="#" onClick={this.props.action} className="btn btn-primary">Plans & Pricing </a>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>


</section>

            </React.Fragment>
        );
    }
}

export default WhatWeDo;
