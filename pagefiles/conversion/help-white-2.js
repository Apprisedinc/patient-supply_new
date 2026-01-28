import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from "reactstrap";

//Import Components
import SectionTitleLeft from "../../components/Shared/section-title-left";

// import images
import white5 from '../../images/landing/white-image-5.png';
import white6 from '../../images/landing/white-image-6.png';
import white7 from '../../images/landing/white-image-7.png';
import white8 from '../../images/landing/white-image-8.png';
import white9 from '../../images/landing/white-image-9.png';
import white10 from '../../images/landing/white-image-10.png';
import white11 from '../../images/landing/white-image-11.png';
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
                    <Row className="align-items-center my-4">
                        <Col lg={{size: "6", offset: 0}} md="6" className=" mt-0">
                            <div className="section-title">
                                <p className="h1 title mb-3 ">Get new clients with text message marketing</p>
                                <p className="para-desc ">Take advantage of text message marketing to stand out and grow your firm. Text message marketing is highly effective with the younger demographic. It’s also a great way to send seasonal reminders to fill your schedule in advance.</p>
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
                                      <img src={white5} className="white-image img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="0"/>
                                    </div>

                                </div>
                            </div>
                        </Col>

                    </Row>
                    <Row className="align-items-center my-4">
                        <Col lg="6" md="6">
                            <div className="white-left white-left-5 position-relative">
                                  <img src={white6} className="white-image white-image-5 img-fluid" alt=""  data-aos="fade-right" data-aos-duration="1000" data-aos-delay="0"/>
                            </div>
                        </Col>

                        <Col lg="6" md="6" className="mt-5 mt-sm-0">
                            <div className="section-title">
                                <h1 className="title mb-3 ">Stand out on 50+ local directories, sites and apps </h1>
                                <p className="para-desc ">Not only can you ensure that your accounting firm is listed on more than 50 of the top local directories, sites and apps, but you can also ensure that your listing stands out. Syndicated business facts across listings makes updates quick and easy.</p>
                                <div className="mt-4">
                                <a href="#" onClick={this.props.action} className="btn btn-primary">Plans & Pricing </a>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
                <Container className="">
                    <Row className="align-items-center my-4">
                        <Col lg={{size: "6", offset: 0}} md="6" className="mt-3 mt-0">
                            <div className="section-title">
                                <p className="h1 title mb-3 ">Build a strong online reputation for your firm</p>
                                <p className="para-desc ">Make the right first impression on prospective clients by building a strong online reputation for your accounting firm. Generate and manage reviews across the web from one place and gain more control over your reputation.</p>
                                <div className="mt-4">
                                <a href="#" onClick={this.props.action} className="btn btn-primary">Plans & Pricing </a>
                                </div>
                            </div>
                        </Col>
                        <Col lg="6" md="6" className="">
                            <div className="position-relative">
                                <div className="text-center text-md-left">
                                    <div className="white-image-4">
                                      <img src={white7} className="white-image img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="0"/>
                                    </div>

                                </div>
                            </div>
                        </Col>

                    </Row>
                    <Row className="align-items-center my-4">
                        <Col lg="6" md="6">
                            <div className="white-left white-left-5 position-relative">
                                  <img src={white8} className="white-image white-image-5 img-fluid" alt=""  data-aos="fade-right" data-aos-duration="1000" data-aos-delay="0"/>
                            </div>
                        </Col>

                        <Col lg="6" md="6" className="mt-5 mt-sm-0">
                            <div className="section-title">
                                <h1 className="title mb-3 ">Connect with your clients on social media </h1>
                                <p className="para-desc ">Social media is perfect for expanding your reach, establishing trust in your firm and building stronger connections with your clients and community. With Social, it’s easy to manage your presence across Facebook, Instagram, LinkedIn and more, and you can do it all from one place.</p>
                                <div className="mt-4">
                                <a href="#" onClick={this.props.action} className="btn btn-primary">Plans & Pricing </a>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
                <Container className="">
                    <Row className="align-items-center my-4">
                        <Col lg={{size: "6", offset: 0}} md="6" className="mt-3 mt-0">
                            <div className="section-title">
                                <p className="h1 title mb-3 ">Get your firm ranked high with content marketing</p>
                                <p className="para-desc ">Generate low-cost organic leads and get found on search engines, like Google and Bing, with content marketing. You’ll also get easy-to-understand analytics to help you keep a close eye on your keyword rankings and organic performance over time.</p>
                                <div className="mt-4">
                                <a href="#" onClick={this.props.action} className="btn btn-primary">Plans & Pricing </a>
                                </div>
                            </div>
                        </Col>
                        <Col lg="6" md="6" className="">
                            <div className="position-relative">
                                <div className="text-center text-md-left">
                                    <div className="white-image-4">
                                      <img src={white9} className="white-image img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="0"/>
                                    </div>

                                </div>
                            </div>
                        </Col>

                    </Row>
                    <Row className="align-items-center my-4">
                        <Col lg="6" md="6">
                            <div className="white-left white-left-5 position-relative">
                                  <img src={white10} className="white-image white-image-5 img-fluid" alt=""  data-aos="fade-right" data-aos-duration="1000" data-aos-delay="0"/>
                            </div>
                        </Col>

                        <Col lg="6" md="6" className="mt-5 mt-sm-0">
                            <div className="section-title">
                                <h1 className="title mb-3 ">Generate more clients with multi-channel advertising </h1>
                                <p className="para-desc ">Want more clients, fast? Get quality leads across Facebook, Google, Instagram, YouTube and more with multi-channel ad campaigns. Drive results and maximize your ROI by keeping track of what’s working and what isn’t, and letting the data guide your strategy.</p>
                                <div className="mt-4">
                                <a href="#" onClick={this.props.action} className="btn btn-primary">Plans & Pricing </a>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
                <Container className="">
                    <Row className="align-items-center my-4">
                        <Col lg={{size: "6", offset: 0}} md="6" className="mt-3 mt-0">
                            <div className="section-title">
                                <p className="h1 title mb-3 ">Make your brand beautiful</p>
                                <p className="para-desc ">Generate low-cost organic leads and get found on search engines, like Google and Bing, with content marketing. You’ll also get easy-to-understand analytics to help you keep a close eye on your keyword rankings and organic performance over time.</p>
                                <div className="mt-4">
                                <a href="#" onClick={this.props.action} className="btn btn-primary">Plans & Pricing </a>
                                </div>
                            </div>
                        </Col>
                        <Col lg="6" md="6" className="">
                            <div className="position-relative">
                                <div className="text-center text-md-left">
                                    <div className="white-image-4">
                                      <img src={white11} className="white-image img-fluid" alt=""  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="0"/>
                                    </div>

                                </div>
                            </div>
                        </Col>

                    </Row>
                </Container>


</section>
<div className="position-relative">
    <div className=" shape text-light">
        <svg width="2099" height="130" viewBox="0 0 2099 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 129.778C1006.5 -161 2099 129.778 2099 129.778H0Z" fill="white"/>
        </svg>

    </div>
</div>

            </React.Fragment>
        );
    }
}

export default WhatWeDo;
