import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from "reactstrap";

//Import Components
import SectionTitleLeft from "../../components/Shared/section-title-left";

// import images
import clients1 from '../../images/landing/white-clients-1.png';
import element1 from '../../images/conversion/element-1.svg';
import element2 from '../../images/conversion/element-2.svg';
import element3 from '../../images/conversion/element-3.svg';
import element4 from '../../images/conversion/element-4.svg';
import element5 from '../../images/conversion/element-5.svg';
import element6 from '../../images/conversion/element-6.svg';
import element7 from '../../images/conversion/element-7.svg';
import element8 from '../../images/conversion/element-8.svg';
import mouse from '../../images/conversion/Mouse.svg';
import mouse1 from '../../images/conversion/Mouse-1.svg';
import mouse2 from '../../images/conversion/Mouse-2.svg';
import zap from '../../images/conversion/Zap.svg';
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

            <section className="section pt-5 elements-section">
              <Container className="">
                  <Row className="align-items-center">
                    <Col lg={{size: "6", offset: 3}} md="6" className="">
                        <div className="section-title">
                            <p className="h1 mb-2 text-center ">8 Elements of a Conversion Driven Website</p>
                        </div>
                    </Col>
                  </Row>
                  <Row className="align-items-center formula-element formula-element-1">
                      <Col xs={{size: "12", order: 1, offset: 0}} className="d-lg-none">
                        <div className="section-title d-lg-none">
                            <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #1</p>
                            <p className="h1  mb-3 ">3P Formula </p>
                        </div>

                      </Col>
                      <Col xs={{size: "12", order: 3, offset: 0}} lg={{size: "6", order: 1,  offset: 0}} className="mt-4 mt-lg-2">
                          <div className="section-title d-none d-lg-block">
                              <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #1</p>
                              <p className="h1  mb-3 ">3P Formula </p>
                          </div>

                              <p className="para-desc ">Every page on your website should call out your Perfect Prospect, highlight there #1 pain point and show them how your business can solve their pain point. Do this and your website will grow your business. Get it wrong and your website will become a white elephant. It may look good, but it will be good for nothing.</p>
                              <div className="mt-2">
                           
                              </div>
                      </Col>
                      <Col xs={{size: "12", order: 2, offset: 0}} lg={{size: "6", order: 2,  offset: 0}} className="pl-lg-5">
                          <div className="position-relative">
                              <div className="text-center text-md-left">
                                  <div className="formula-icons">
                                    <img src={element1} className="main-icon img-fluid" alt=""  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="0"/>
                                    <img src={mouse} className="moving-icon mouse img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200"/>
                                    <img src={mouse2} className="moving-icon mouse-2 img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="400"/>
                                    <img src={zap} className="moving-icon zap img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="600"/>
                                    <img src={mouse1} className="moving-icon mouse-1 img-fluid" alt=""  data-aos="fade-up" data-aos-duration="1000" data-aos-delay="800"/>

                                  </div>

                              </div>
                          </div>
                      </Col>

                  </Row>
                  <Row className="align-items-center formula-element formula-element-2">
                      <Col xs={{size: "12", order: 1, offset: 0}} className="d-lg-none">
                        <div className="section-title d-lg-none">
                          <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #2</p>
                          <p className="h1  mb-3 ">3 Offers </p>
                        </div>

                      </Col>
                      <Col xs={{size: "12", order: 2, offset: 0}} lg={{size: "6", order: 1,  offset: 0}} className="">
                      <div className="position-relative">
                          <div className="">
                              <div className="formula-icons formula-icons-reverse">
                                <img src={element2} className="main-icon img-fluid" alt=""  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="0"/>
                                <img src={mouse} className="moving-icon mouse img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200"/>
                                <img src={mouse2} className="moving-icon mouse-2 img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="400"/>
                                <img src={zap} className="moving-icon zap mover img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="600"/>
                                <img src={mouse1} className="moving-icon mouse-1 img-fluid" alt=""  data-aos="fade-up" data-aos-duration="1000" data-aos-delay="800"/>

                              </div>

                          </div>
                      </div>
                      </Col>
                      <Col xs={{size: "12", order: 3, offset: 0}} lg={{size: "6", order: 2,  offset: 0}} className="pl-lg-5 mt-4 mt-lg-2">
                              <div className="section-title d-none d-lg-block">
                                <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #2</p>
                                <p className="h1  mb-3 ">3 Offers </p>
                              </div>
                          <p className="para-desc ">97% of website visitors will leave your website and never return. If you want to win them as a customer, you need to capture their email address and phone number with an offer like an eBook in exchange for their phone number. Then you can call them and convert them into a client.</p>
                          <div className="mt-4">
                         
                          </div>
                      </Col>
                  </Row>
                  <Row className="align-items-center formula-element formula-element-3">
                      <Col xs={{size: "12", order: 1, offset: 0}} className="d-lg-none">
                        <div className="section-title d-lg-none">
                          <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #3</p>
                          <p className="h1  mb-3 ">Automated Follow Up </p>
                        </div>

                      </Col>
                      <Col xs={{size: "12", order: 3, offset: 0}} lg={{size: "6", order: 1,  offset: 0}} className="mt-4 mt-lg-2">
                          <div className="section-title d-none d-lg-block">
                            <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #3</p>
                            <p className="h1  mb-3 ">Automated Follow Up </p>
                          </div>

                              <p className="para-desc ">Once you have captured your website visitors email address, you can send them a series of pre-written emails, including a discount at the end, which convince them to hire you as their carpet cleaner.</p>
                              <div className="mt-2">
                            
                              </div>
                      </Col>
                      <Col xs={{size: "12", order: 2, offset: 0}} lg={{size: "6", order: 2,  offset: 0}} className="pl-lg-5">
                          <div className="position-relative">
                              <div className="text-center text-md-left">
                                  <div className="formula-icons">
                                    <img src={element3} className="main-icon img-fluid" alt=""  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="0"/>
                                    <img src={mouse} className="moving-icon mouse img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200"/>
                                    <img src={mouse2} className="moving-icon mouse-2 img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="400"/>
                                    <img src={zap} className="moving-icon zap img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="600"/>
                                    <img src={mouse1} className="moving-icon mouse-1 img-fluid" alt=""  data-aos="fade-up" data-aos-duration="1000" data-aos-delay="800"/>

                                  </div>

                              </div>
                          </div>
                      </Col>

                  </Row>
                  <Row className="align-items-center formula-element formula-element-4">
                      <Col xs={{size: "12", order: 1, offset: 0}} className="d-lg-none">
                        <div className="section-title d-lg-none">
                          <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #4</p>
                          <p className="h1  mb-3 ">Retargeting </p>
                        </div>

                      </Col>
                      <Col xs={{size: "12", order: 2, offset: 0}} lg={{size: "6", order: 1,  offset: 0}} className="">
                      <div className="position-relative">
                          <div className="">
                              <div className="formula-icons formula-icons-reverse">
                                <img src={element4} className="main-icon img-fluid" alt=""  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="0"/>
                                <img src={mouse} className="moving-icon mouse img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200"/>
                                <img src={mouse2} className="moving-icon mouse-2 img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="400"/>
                                <img src={zap} className="moving-icon zap mover img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="600"/>
                                <img src={mouse1} className="moving-icon mouse-1 img-fluid" alt=""  data-aos="fade-up" data-aos-duration="1000" data-aos-delay="800"/>

                              </div>

                          </div>
                      </div>
                      </Col>
                      <Col xs={{size: "12", order: 3, offset: 0}} lg={{size: "6", order: 2,  offset: 0}} className="pl-lg-5 mt-4 mt-lg-2">
                              <div className="section-title d-none d-lg-block">
                                <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #4</p>
                                <p className="h1  mb-3 ">Retargeting </p>
                              </div>
                              <p className="para-desc ">There are over 2 billion people on Facebook. Every visitor to your website should be shown an advertisement on Facebook to remind them to book in their carpet cleaning with your business. This is not only inexpensive but also very effective in getting visitors back to your website.</p>
                          <div className="mt-4">
                         
                          </div>
                      </Col>
                  </Row>
                  <Row className="align-items-center formula-element formula-element-5">
                      <Col xs={{size: "12", order: 1, offset: 0}} className="d-lg-none">
                        <div className="section-title d-lg-none">
                          <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #5</p>
                          <p className="h1  mb-3 ">Funnel Builder </p>
                        </div>

                      </Col>
                      <Col xs={{size: "12", order: 3, offset: 0}} lg={{size: "6", order: 1,  offset: 0}} className="mt-4 mt-lg-2">
                          <div className="section-title d-none d-lg-block">
                            <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #5</p>
                            <p className="h1  mb-3 ">Funnel Builder </p>
                          </div>

                              <p className="para-desc ">Firstly, we believe in building your marketing funnel into your website. Not having it hidden from your website visitors. Secondly we believe WordPress offer the best funnel building technology on the planet.</p>
                              <div className="mt-2">
                             
                              </div>
                      </Col>
                      <Col xs={{size: "12", order: 2, offset: 0}} lg={{size: "6", order: 2,  offset: 0}} className="pl-lg-5">
                          <div className="position-relative">
                              <div className="text-center text-md-left">
                                  <div className="formula-icons">
                                    <img src={element5} className="main-icon img-fluid" alt=""  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="0"/>
                                    <img src={mouse} className="moving-icon mouse img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200"/>
                                    <img src={mouse2} className="moving-icon mouse-2 img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="400"/>
                                    <img src={zap} className="moving-icon zap img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="600"/>
                                    <img src={mouse1} className="moving-icon mouse-1 img-fluid" alt=""  data-aos="fade-up" data-aos-duration="1000" data-aos-delay="800"/>

                                  </div>

                              </div>
                          </div>
                      </Col>

                  </Row>
                  <Row className="align-items-center formula-element formula-element-6">
                      <Col xs={{size: "12", order: 1, offset: 0}} className="d-lg-none">
                        <div className="section-title d-lg-none">
                          <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #6</p>
                          <p className="h1  mb-3 ">Conversion Optimized Design </p>
                        </div>

                      </Col>
                      <Col xs={{size: "12", order: 2, offset: 0}} lg={{size: "6", order: 1,  offset: 0}} className="">
                      <div className="position-relative">
                          <div className="">
                              <div className="formula-icons formula-icons-reverse">
                                <img src={element6} className="main-icon img-fluid" alt=""  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="0"/>
                                <img src={mouse} className="moving-icon mouse img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200"/>
                                <img src={mouse2} className="moving-icon mouse-2 img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="400"/>
                                <img src={zap} className="moving-icon zap mover img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="600"/>
                                <img src={mouse1} className="moving-icon mouse-1 img-fluid" alt=""  data-aos="fade-up" data-aos-duration="1000" data-aos-delay="800"/>

                              </div>

                          </div>
                      </div>
                      </Col>
                      <Col xs={{size: "12", order: 3, offset: 0}} lg={{size: "6", order: 2,  offset: 0}} className="pl-lg-5 mt-4 mt-lg-2">
                              <div className="section-title d-none d-lg-block">
                                <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #6</p>
                                <p className="h1  mb-3 ">Conversion Optimized Design </p>
                              </div>
                              <p className="para-desc ">Most web designers are focused on making a website look beautiful. But a beautiful website is not what converts visitors into clients. You need to have a website that is optimized to get a visitor to call you or submit their details. This type of website is very different from the kind of site a web designer will create for you. You need a website designed by a marketer.</p>
                          <div className="mt-4">
                         
                          </div>
                      </Col>
                  </Row>
                  <Row className="align-items-center formula-element formula-element-7">
                      <Col xs={{size: "12", order: 1, offset: 0}} className="d-lg-none">
                        <div className="section-title d-lg-none">
                        <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #7</p>
                        <p className="h1  mb-3 ">Marketing Platform </p>
                        </div>

                      </Col>
                      <Col xs={{size: "12", order: 3, offset: 0}} lg={{size: "6", order: 1,  offset: 0}} className="mt-4 mt-lg-2">
                          <div className="section-title d-none d-lg-block">
                          <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #7</p>
                          <p className="h1  mb-3 ">Marketing Platform </p>
                          </div>

                          <p className="para-desc ">Choose the platform you use to build your website carefully. There is only one platform that provides you with all the heavy duty marketing functionality at the best price. Don’t make a mistake and go with Squarespace, Wix or Weebly. Only use WordPress.</p>
                              <div className="mt-2">
                              
                              </div>
                      </Col>
                      <Col xs={{size: "12", order: 2, offset: 0}} lg={{size: "6", order: 2,  offset: 0}} className="pl-lg-5">
                          <div className="position-relative">
                              <div className="text-center text-md-left">
                                  <div className="formula-icons">
                                    <img src={element7} className="main-icon img-fluid" alt=""  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="0"/>
                                    <img src={mouse} className="moving-icon mouse img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200"/>
                                    <img src={mouse2} className="moving-icon mouse-2 img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="400"/>
                                    <img src={zap} className="moving-icon zap img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="600"/>
                                    <img src={mouse1} className="moving-icon mouse-1 img-fluid" alt=""  data-aos="fade-up" data-aos-duration="1000" data-aos-delay="800"/>

                                  </div>

                              </div>
                          </div>
                      </Col>

                  </Row>
                  <Row className="align-items-center formula-element formula-element-8">
                      <Col xs={{size: "12", order: 1, offset: 0}} className="d-lg-none">
                        <div className="section-title d-lg-none">
                        <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #8</p>
                        <p className="h1  mb-3 ">Technical Support </p>
                        </div>

                      </Col>
                      <Col xs={{size: "12", order: 2, offset: 0}} lg={{size: "6", order: 1,  offset: 0}} className="">
                      <div className="position-relative">
                          <div className="">
                              <div className="formula-icons formula-icons-reverse">
                                <img src={element8} className="main-icon img-fluid" alt=""  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="0"/>
                                <img src={mouse} className="moving-icon mouse img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200"/>
                                <img src={mouse2} className="moving-icon mouse-2 img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="400"/>
                                <img src={zap} className="moving-icon zap mover img-fluid" alt=""  data-aos="fade-down-left" data-aos-duration="1000" data-aos-delay="600"/>
                                <img src={mouse1} className="moving-icon mouse-1 img-fluid" alt=""  data-aos="fade-up" data-aos-duration="1000" data-aos-delay="800"/>

                              </div>

                          </div>
                      </div>
                      </Col>
                      <Col xs={{size: "12", order: 3, offset: 0}} lg={{size: "6", order: 2,  offset: 0}} className="pl-lg-5 mt-4 mt-lg-2">
                              <div className="section-title d-none d-lg-block">
                              <p className="h6  my-2 text-uppercase text-primary"  >ELEMENT #8</p>
                              <p className="h1  mb-3 ">Technical Support </p>
                              </div>
                              <p className="para-desc ">Once your website is launched it is not set and forget. You need to be constantly testing and optimizing the website. Having a team to support your as you build out new offers, pages and funnels at an affordable rate it key to making your online marketing strategies work.</p>
                          <div className="mt-4">
                     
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
