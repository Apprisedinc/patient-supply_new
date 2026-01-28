import React, { Component } from 'react';
import { Container, Row, Col } from "reactstrap";
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';
import CountUp from 'react-countup';

import ebook from '../../images/home/ebook.png';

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
            <section className="bg-white pt-4 section  describe-section">
              <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="200" className="circle"></div>
              <Container className="pb-md-5 mb-md-5 mt-0 mt-md-4  ">
                <Row className="align-items-center">
                  <Col className="d-md-none mb-5"  style={{"zIndex":3}}><p className="h5  my-2 text-center"  ><span className="text-primary">FREE</span> Blueprint & Framework!</p></Col>
                  <Col lg={{size: 6, order: 1}} xs={{size: 12, order:1}} style={{"zIndex":2}} >
                        <div className="describe-left position-relative" data-aos="fade-right" data-aos-duration="900" data-aos-delay="100">
                            <Parallax x={["20px", "-20px"]} >
                                <img src={ebook} className="img-fluid  ebook" />
                            </Parallax>
                        </div>
                  </Col>

                  <Col className="mt-4 pt-2 mt-lg-0 pt-lg-0 describe-right" lg={{size: 6, order: 2}} xs={{size: 12, order:2}} style={{"zIndex":3}}>
                      <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="200" className="circle"></div>
                      <div className="section-title ml-lg-4">
                          <h1 className="h2 mb-2 text-center "><span className="text-primary">8</span> Ways To <span className="text-primary">Triple</span> Your Website Leads in <span className="text-primary">30</span> Days!</h1>
                          <p className="h4 d-none d-md-block  my-2 text-center"  ><span className="text-primary">FREE</span> Blueprint & Framework!</p>
                           <iframe src="https://msgsndr.com/widget/form/GA8n6VVfRcPMPyemzrIM" style={{"border":"none","width":"100%"}} scrolling="no" id="GA8n6VVfRcPMPyemzrIM"></iframe>
                           <p className="describe-text  my-3 text-center" >Find Out What <span className="text-primary">The Top 5%</span> of Businesses In Your Industry Are Doing To Get More Leads Online</p>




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
