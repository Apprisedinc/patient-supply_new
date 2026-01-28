import React, { Component } from 'react';
import { Container, Row, Col } from "reactstrap";
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';
import CountUp from 'react-countup';
import Link from "next/link";
import allPackages from '../../images/new-homepage/all-packages.png';
import logo from '../../images/large-logo.png';

function PackagesInclude() {
    const advantages = [
        "Guaranteed Leads",
        "Custom Website",
        "24/7 Support",
        "Analytics Dashboard",
        "Custom Marketing Plan",
        "Suite of Marketing Tools", 
        "SEO, Google and Social Ads",
        "Marketing and Sales Consulting",
        
        
    ]
    return (
        <React.Fragment><ParallaxProvider>
            <section className="packages-include">
                <Container className="">
                    <div className="packages-include-inner">
                        <Row className="align-items-center">
                            <Col lg={{ size: 4, order: 1 }} xs={{ size: 12, order: 1 }} >
                                <div className="text-center position-relative" data-aos="fade-right" data-aos-duration="900" data-aos-delay="100">
                                    <img src={allPackages} className="d-none d-lg-block img-fluid all-packages" />
                                    <img src={logo} className="d-lg-none px-3 img-fluid all-packages" />
                                </div>
                            </Col>

                            <Col className="mt-4 pt-2 mt-lg-0 pt-lg-0 describe-right" lg={{ size: 8, order: 2 }} xs={{ size: 12, order: 2 }}>
                                <div className="section-title ml-lg-4">
                                    <p className="h3 mb-3 text-uppercase">All packages include:</p>
                                    <Row className="describe-icons">
                                        {
                                            advantages.map((advantage, key) =>
                                                <Col lg="6" key={key}>
                                                    <div className="pb-0 pt-2" data-aos="zoom-in" data-aos-duration="500" data-aos-delay={key * 100}>
                                                        <i className={"mdi mdi-check float-left mr-3 text-success describe-icon"}></i>
                                                        <div className="overflow-hidden d-block">
                                                            <p className="h6"> {advantage} </p>
                                                        </div>
                                                    </div>
                                                </Col>
                                            )
                                        }
                                    </Row>
                                    
                                </div>
                            </Col>
                        </Row>
                    </div>
                </Container>
            </section>
        </ParallaxProvider></React.Fragment>
    );
}

export default PackagesInclude;
