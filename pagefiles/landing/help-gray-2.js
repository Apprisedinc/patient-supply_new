import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from "reactstrap";

//Import Components
import SectionTitleLeft from "../../components/Shared/section-title-left";

// import images
import gray4 from '../../images/landing/gray-image-4.png';
import gray5 from '../../images/landing/gray-image-5.png';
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


            <section className="section pt-5 gray-section gray-section-2">
                <Container className="">
                    <Row className="align-items-center">
                        <Col lg={{size: "6", offset: 0}} md="6" className="mt-3 mt-0">
                            <div className="section-title">
                                <p className="h1 title mb-3 text-white">Manage lifelong clients with an accounting CRM</p>
                                <p className="para-desc text-white">Use a CRM that streamlines client relationship management and is designed for CPAs and accounting firms. Keep track of day-to-day client communications, schedules, tasks and contacts from a single dashboard that can be customized to your organizational style.</p>
                                <div className="mt-4">
                                <a href="#" onClick={this.props.action} className="btn btn-primary">Plans & Pricing </a>
                                </div>
                            </div>
                        </Col>
                        <Col lg="6" md="6" className="">
                            <div className="position-relative">
                                <div className="text-center text-md-left">
                                    <div className="gray-image gray-image-4">
                                      <img src={gray4} className=" img-fluid" alt=""  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="0"/>

                                    </div>

                                </div>
                            </div>
                        </Col>

                    </Row>
                </Container>
                <Container className="">
                    <Row className="align-items-center">
                        <Col lg="6" md="6">
                            <div className="gray-left gray-left-5 position-relative">
                                  <img src={gray5} className="gray-image gray-image-5 img-fluid" alt=""  data-aos="fade-right" data-aos-duration="1000" data-aos-delay="0"/>
                            </div>
                        </Col>

                        <Col lg="6" md="6" className="mt-0 mt-sm-0">
                            <div className="section-title">
                                <h1 className="title mb-3 text-white">Out-of-the-box accountant email campaigns that work </h1>
                                <p className="para-desc text-white">Keep your clients up to date with relevant reminders, give them the information they need to get through tax season, generate more reviews and more with email marketing. Attractive, accounting firm email design templates make building email campaigns fast and easy.</p>
                                <div className="mt-4">
                                <a href="#" onClick={this.props.action} className="btn btn-primary">Plans & Pricing </a>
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
