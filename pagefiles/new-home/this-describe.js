import React, { Component } from 'react';
import { Container, Row, Col } from "reactstrap";
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';
import CountUp from 'react-countup';
import Link from "next/link";

import shares from '../../images/packages/shares.png';
import yourCompany from '../../images/new-homepage/free-month-of-ads.jpeg';

import business from '../../images/packages/business-icon.svg';

class FeatureDescription extends Component {
    render() {
        return (
            <React.Fragment><ParallaxProvider>
            <section className="bg-white pt-4 section  describe-your-company">
              <Container className="pb-md-5 mb-md-5 mt-0 mt-md-4  ">
                <Row className="align-items-center">
                  <Col lg={{size: 6, order: 1}} xs={{size: 12, order:1}} >
                        <div className="text-center position-relative px-3" data-aos="fade-right" data-aos-duration="900" data-aos-delay="100">
                            <Parallax x={["20px", "-20px"]} >
                            <div className="image-boxes pr-lg-4" >
                                <img src={yourCompany} className="img-fluid rounded your-company" />
                                
                            </div>
                            </Parallax>
                        </div>
                  </Col>

                  <Col className="mt-4 pt-2 mt-lg-0 pt-lg-0 describe-right" lg={{size: 6, order: 2}} xs={{size: 12, order:2}}>
                      <div className="section-title ml-lg-4">
                          <p className="h3 mb-3">Get a <u>Free Month</u> of Ads</p>
                          <div className="great-business" >
                           <div className="h5">Does this describe your practice?</div>
                           <Row className="describe-icons">
                               {
                                   this.props.advantages.map((facility, key) =>
                                       <Col xs="12" key={key}>
                                           <div className="pb-0 pt-2" data-aos="zoom-in" data-aos-duration="500" data-aos-delay={key*100}>
                                               <i className={"mdi "+ facility.icon + " float-left mr-3 " + (facility.active?"text-success":"text-danger zoom-in-out red") + " describe-icon"}></i>
                                               <div className="overflow-hidden d-block">
                                                   <p className="h6"> {facility.title} </p>
                                               </div>
                                               
                                           </div>
                                       </Col>
                                   )
                               }
                           </Row>
                         
                           </div>
                           <p className="describe-text  my-3 "  >If so, <b>we're here to help!</b></p>
                           <p className="describe-text  my-3 " >Helping dental practices reach new levels is <span className="text-primary"><br className="d-none d-sm-block" /><b>our job</b></span>.</p>

                      </div>
                      <div className="text-left">
                                    <Link href="/marketing-assessment" >
                                            <a className="btn px-3 btn-primary" data-aos="fade-right" data-aos-duration="800" data-aos-delay="400">Get a Free Month of Dental Ads<i className="mdi mdi-arrow-right"></i></a>
                                            
                                        </Link>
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
