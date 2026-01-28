import React, { Component } from 'react';
import { Container, Row, Col } from "reactstrap";
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';
import CountUp from 'react-countup';

import caseImg from '../../images/conversion/case.png';

class FeatureDescription extends Component {
  componentDidMount () {
    const script = document.createElement("script");
    script.src = "https://msgsndr.com/js/form_embed.js";
    script.async = true;

    document.body.appendChild(script);
}

    render() {
        return (
            <React.Fragment><ParallaxProvider>
            <section className=" pt-5 section  case-section funnel-case">
              <Container className="pb-md-5 mb-md-5 mt-0 mt-md-4  ">
                <Row className="align-items-center">
                  <Col xs="12" lg={{size: 6, offset: 3}} className=" mb-md-5" >
                    <p className="h1 mb-2 text-center ">CASE STUDY</p>
                  </Col>
                  <Col lg={{size: 10, offset: 1}} xs={{size: 12}} className="case-download-box">
                    <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="300" className="circle circle-1"/>
                    <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="600" className="circle circle-2"/>
                    <div className="case-download">
                    <Row className="align-items-center">
                      <Col lg={{size: 6, order: 1}} xs={{size: 12, order:1}} style={{"zIndex":2}} >
                            <div className=" position-relative p-3" data-aos="fade-in" data-aos-duration="900" data-aos-delay="0">
                                    <img src={caseImg} className="img-fluid  case" />
                            </div>
                      </Col>

                      <Col className="mt-md-4 pt-2 mt-lg-0 pt-lg-0 describe-right p-3" lg={{size: 6, order: 2}} xs={{size: 12, order:2}} style={{"zIndex":3}}>
                          <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="200" className="circle"></div>
                          <div className="section-title mr-2">
                          <p className="h3 mb-2  ">How a Conversion Driven Website Filled Buffalo's Best Flooring Funnel With Leads</p>
                          <p className=" mb-2  ">Learn how a Conversion Driven Website generated 81 Leads in 3 weeks for a cost of $2.47 per lead which lead to 23 closed appointments.</p>

                          </div>
                        </Col>
                      </Row>
                      </div>
                  </Col>
                </Row>
              </Container>
            </section>
            </ParallaxProvider></React.Fragment>
        );
    }
}

export default FeatureDescription;
