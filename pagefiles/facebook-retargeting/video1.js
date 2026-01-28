import React, { Component } from 'react';
import { Container, Row, Col} from "reactstrap";
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';
import CountUp from 'react-countup';

import ebook from '../../images/conversion/book.png';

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
            <section id="funnel" className=" funnel-video-section" >
              <Container className="pb-md-5 mt-0 mt-md-4  ">
                <Row className="align-items-center">
                  <Col xs="12" lg={{size: 6, offset: 3}} className=" mb-5" >
                    <p className="h2 text-primary mb-2 text-center ">How to Generate Leads using Facebook Retargeting</p>
                  </Col>
                  <Col lg={{size: 8, offset: 2}} xs={{size: 12}} className="funnel-video-box">
                    <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="300" className="circle circle-1"/>
                    <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="600" className="circle circle-2"/>
                    <div className="funnel-video">
                      <div class="embed-responsive embed-responsive-3by2 w-100" style={{zIndex: 2, overflow: 'hidden', borderRadius: '15px'}}>
                        <iframe src="https://player.vimeo.com/video/527936588" width="640" height="426" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Container>
              <div className="shape-wrap position-relative">
                  <div className="no-zoom shape text-light">
                      <svg width="2099" height="130" viewBox="0 0 2099 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 129.778C1006.5 -161 2099 129.778 2099 129.778H0Z" fill="white"/>
                      </svg>

                  </div>
              </div>

            </section>
            </ParallaxProvider></React.Fragment>
        );
    }
}

export default FeatureDescription;
