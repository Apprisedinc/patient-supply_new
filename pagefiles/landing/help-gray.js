import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from "reactstrap";

//Import Components
import SectionTitleLeft from "../../components/Shared/section-title-left";

// import images
import gray1 from '../../images/landing/gray-image-1.png';
import gray2 from '../../images/landing/gray-image-2.png';
import gray3 from '../../images/landing/gray-image-3.png';
import graydots1 from '../../images/landing/gray-dots-1.png';
import graydots2 from '../../images/landing/gray-dots-2.png';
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
            <div className="position-relative">
                <div className=" shape text-light">
                      <svg xmlns="http://www.w3.org/2000/svg" width="2100" height="73" viewBox="0 0 2100 73" fill="none">
                      <path d="M0.5 0.5C982 162 2099.5 0.5 2099.5 0.5H0.5Z" fill="white"/>
                      </svg>
                </div>
            </div>


            <section className="section pt-5 gray-section">
                <Container className="">
                    <Row className="align-items-center">
                        <Col lg="6" md="6">
                            <div className="gray-left gray-left-1 position-relative">
                                  <img src={graydots1} className="gray-dots gray-dots-1 mover" alt=""/>
                                  <img src={gray1} className="gray-image gray-image-1 img-fluid" alt=""  data-aos="fade-right" data-aos-duration="1000" data-aos-delay="0"/>
                            </div>
                        </Col>

                        <Col lg="6" md="6" className="mt-0 mt-sm-0">
                            <div className="section-title">
                                <h1 className="title mb-3 text-white">The marketing team to help you grow your accounting firm </h1>
                                <p className="para-desc text-white">Not only do you get the tools you need to scale your accounting firm, but you also get the do-it-for-you marketing programs and a marketing team to help you grow — all from one platform. Let us focus on growing your accounting firm so you can focus on running it.</p>
                                <div className="mt-4">
                                <a href="#" onClick={this.props.action} className="btn btn-primary">Plans & Pricing </a>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>

                <Container className="">
                    <Row className="align-items-top">
                        <Col lg={{size: "4", offset: 2}} md="6" className="mt-3 mt-0">
                            <div className="section-title">
                                <p className="h1 title mb-3 text-white">Easy payment and invoice management</p>
                                <p className="para-desc text-white">Give your clients the option to make payments on your website or in your office with an all-inclusive payment solution. You can also create invoices and monitor the status of existing invoices from one dashboard, making it easy to see which invoices are open, paid or overdue.</p>
                                <div className="mt-4">
                                <a href="#" onClick={this.props.action} className="btn btn-primary">Plans & Pricing </a>
                                </div>
                            </div>
                        </Col>
                        <Col lg="6" md="6" className="pl-5">
                            <div className="position-relative">
                                <div className="text-center text-md-left">
                                    <div className="gray-image gray-image-2">
                                      <img src={gray2} className=" img-fluid" alt=""  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="0"/>

                                    </div>

                                    <div className="gray-image-3">
                                      <span className="cash-flow"  data-aos="fade-right" data-aos-duration="1000" data-aos-delay="100"><i className="mdi mdi-check text-success font-weight-bold mr-1" ></i>TAX PAID</span>
                                      <img src={gray3} className="gray-image img-fluid" alt=""  data-aos="fade-right" data-aos-duration="1000" data-aos-delay="400"/>
                                    </div>
                                    <img src={graydots2} className="gray-dots gray-dots-2 mover" alt=""/>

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
