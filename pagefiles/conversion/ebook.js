import React, { Component } from 'react';
import { Container, Row, Col } from "reactstrap";
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';
import CountUp from 'react-countup';

import ebook from '../../images/conversion/book.jpg';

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
            <section id="learnmore" className="bg-white pt-4 section  ebook-section">
              <Container className="pb-md-5 mb-md-5 mt-0 mt-md-4  ">
                <Row className="align-items-center">
                  <Col xs="12" lg={{size: 6, offset: 3}} className=" mb-5" >
                    <p className="h5  my-2 text-center text-primary">FREE Website & Google Flowchart!</p>
                    <p className="h1 mb-2 text-center ">How to Generate Leads on Autopilot from Your Website!</p>
                    <p className="describe-text text-primary my-3 text-center" >Sign up now to get access to our step-by-step flow chart to grow your business up to 350% </p>
                  </Col>
                  <Col lg={{size: 10, offset: 1}} xs={{size: 12}} className="ebook-download-box">
                    <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="300" className="circle circle-1"/>
                    <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="600" className="circle circle-2"/>
                    <div className="ebook-download">
                    <Row className="align-items-center">
                      <Col lg={{size: 6, order: 1}} xs={{size: 12, order:1}} style={{"zIndex":2}} >
                            <div className=" position-relative p-3" data-aos="fade-in" data-aos-duration="900" data-aos-delay="0">
                                    <img src={ebook} className="img-fluid  ebook" />
                            </div>
                      </Col>

                      <Col className="mt-4 pt-2 mt-lg-0 pt-lg-0 describe-right p-3" lg={{size: 6, order: 2}} xs={{size: 12, order:2}} style={{"zIndex":3}}>
                          <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="200" className="circle"></div>
                          <div className="section-title ml-lg-4">
                               <iframe src="https://msgsndr.com/widget/form/pHKt5fgVQ5gN1zioqLTk" style={{"border":"none","width":"100%"}} scrolling="no" id="pHKt5fgVQ5gN1zioqLTk">
                               </iframe>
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
