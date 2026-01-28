import React, { Component } from 'react';
import { Container, Row, Col } from "reactstrap";
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';
import CountUp from 'react-countup';

import shares from '../../images/packages/shares.png';

class FeatureDescription extends Component {
    render() {
        return (
            <React.Fragment><ParallaxProvider>
            <Container className="pb-5 mb-md-5 mt-100 mt-60 describe-section">
                <Row className="align-items-center">
                      <Col lg={{size: 6, order: 1}} xs={{size: 12, order:2}}>
                        <div className="describe-left position-relative">
                            <Parallax x={["0px", "-80px"]} y={["0px", "-80px"]}>
                                <div className="graphic-boxes" data-aos="fade-up" data-aos-duration="1500" data-aos-delay="0">
                                  <div className="graphic-box graphic-box-1">
                                    <div className="graphic-box-title"><span className="green-circle"></span> <CountUp end={120} delay={1} />% <span className="box-subtitle">Higher</span></div>
                                    <Row className="box-charts">
                                      <Col xs="4">
                                        <div className="box-charts-rect box-charts-rect-1"></div>
                                      </Col>
                                      <Col xs="4">
                                        <div className="box-charts-rect box-charts-rect-2"></div>
                                      </Col>
                                      <Col xs="4">
                                        <div className="box-charts-rect box-charts-rect-3"></div>
                                      </Col>
                                      <Col xs="4">
                                        <span className="month-name">Jan</span>
                                      </Col>
                                      <Col xs="4">
                                        <span className="month-name">Feb</span>
                                      </Col>
                                      <Col xs="4">
                                        <span className="month-name">Mar</span>
                                      </Col>
                                    </Row>
                                  </div>
                                  <div className="graphic-box graphic-box-blue graphic-box-2"  >
                                    <div className="tricolor-circle" style={{ backgroundImage: `url(${shares})` }}><CountUp end={60} delay={1} />%</div>
                                    <div className="graphic-box-info">Shares/month</div>
                                  </div>
                                  <div className="graphic-box graphic-box-3">
                                    <div className="box-numbers">
                                        <div className="single-circle single-circle-1"><CountUp end={80} delay={2} />%</div>
                                      <div className="numbers-text">
                                        <div className="numbers-title">Increase Traffic</div>
                                        <div className="numbers-subtitle">1 month</div>
                                      </div>
                                    </div>
                                    <div className="box-numbers">
                                        <div className="single-circle single-circle-2"><CountUp end={70} delay={1.5} />%</div>
                                      <div className="numbers-text">
                                        <div className="numbers-title">Increase Traffic</div>
                                        <div className="numbers-subtitle">1 month</div>
                                      </div>
                                    </div>
                                    <div className="box-numbers">
                                        <div className="single-circle single-circle-3"><CountUp end={60} delay={1} />%</div>
                                      <div className="numbers-text">
                                        <div className="numbers-title">Increase Traffic</div>
                                        <div className="numbers-subtitle">1 month</div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                            </Parallax>
                        </div>
                    </Col>

                    <Col className="mt-4 pt-2 mt-lg-0 pt-lg-0 describe-right" lg={{size: 6, order: 2}} xs={{size: 12, order:1}}>
                        <div className="section-title ml-lg-4">
                            <p className="h1 mb-3" data-aos="fade-left" data-aos-duration="1000"  data-aos-delay="500">Does This Describe <br/><span className="text-primary">Your Company?</span></p>
                             <Row className="describe-icons">
                                 {
                                     this.props.advantages.map((facility, key) =>
                                         <Col xs="12" key={key}>
                                             <div className="pb-0 pt-4" data-aos="fade-up" data-aos-duration="800" data-aos-delay={600 + 200*key}>
                                                 <i className={"mdi "+ facility.icon + " float-left mr-3 " + (facility.active?"text-success":"text-danger") + " describe-icon"}></i>
                                                 <div className="overflow-hidden d-block">
                                                     <h5> {facility.title} </h5>
                                                 </div>
                                             </div>
                                         </Col>
                                     )
                                 }
                             </Row>
                             <p className="describe-text  my-3 " data-aos="fade-up" data-aos-duration="800" data-aos-delay="1500" >If so, <b>we're here to help!</b></p>
                             <p className="describe-text  my-3 " data-aos="fade-up" data-aos-duration="800" data-aos-delay="1800">Helping companies reach new levels is our job.</p>

                        </div>
                    </Col>
                </Row>
            </Container>
              </ParallaxProvider>
            </React.Fragment>
        );
    }
}

export default FeatureDescription;
