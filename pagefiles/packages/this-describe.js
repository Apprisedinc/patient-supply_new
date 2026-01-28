import React, { Component } from 'react';
import { Container, Row, Col } from "reactstrap";
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';
import CountUp from 'react-countup';

import shares from '../../images/packages/shares.png';
import traffic from '../../images/packages/traffic.gif';
import business from '../../images/packages/business-icon.svg';

class FeatureDescription extends Component {
    render() {
        return (
            <React.Fragment><ParallaxProvider>
            <section className="bg-white pt-4 section  describe-section">
              <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="200" className="circle"></div>
              <Container className="pb-md-5 mb-md-5 mt-0 mt-md-4  ">
                <Row className="align-items-center">
                  <Col lg={{size: 6, order: 1}} xs={{size: 12, order:2}} >
                        <div className="describe-left position-relative" data-aos="fade-right" data-aos-duration="900" data-aos-delay="100">
                            <Parallax x={["20px", "-20px"]} >
                            <div className="graphic-boxes" >
                              <div className="graphic-box graphic-box-1" >
                                <div className="graphic-box-title"><span className="green-circle"></span> <span className="box-subtitle">Foot Traffic</span></div>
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
                                <div className="graphic-box-info">Optimization</div>
                              </div>
                              <div className="graphic-box graphic-box-3">
                                <img src={traffic} className="img-fluid rounded your-traffic" />
                              </div>
                            </div>
                            </Parallax>
                        </div>
                  </Col>

                  <Col className="mt-4 pt-2 mt-lg-0 pt-lg-0 describe-right" lg={{size: 6, order: 2}} xs={{size: 12, order:1}}>
                      <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="200" className="circle"></div>
                      <div className="section-title ml-lg-4">
                          <p className="h1 mb-3 text-uppercase">Does This Describe <br/><span className="text-primary">Your Company?</span></p>
                          <div className="great-business" >
                           <div className="great-header">A Great Business <img src={business} data-aos="zoom-in" data-aos-duration="800" data-aos-delay="300" className="business-icon"/></div>
                           <Row className="describe-icons">
                               {
                                   this.props.advantages.map((facility, key) =>
                                       <Col xs="12" key={key}>
                                           <div className="pb-0 pt-4" data-aos="zoom-in" data-aos-duration="500" data-aos-delay={key*100}>
                                               <i className={"mdi "+ facility.icon + " float-left mr-3 " + (facility.active?"text-success":"text-white zoom-in-out red") + " describe-icon"}></i>
                                               <div className="overflow-hidden d-block">
                                                   <p className="h5"> {facility.title} </p>
                                               </div>
                                           </div>
                                       </Col>
                                   )
                               }
                           </Row>
                           </div>
                           <p className="describe-text  my-3 "  >If so, <b>we're here to help!</b></p>
                           <p className="describe-text  my-3 " >Helping companies reach new levels is <span className="text-primary">our job</span>.</p>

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
