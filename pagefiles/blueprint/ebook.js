import React, { Component } from 'react';
import { Container, Row, Col } from "reactstrap";
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';
import CountUp from 'react-countup';

import logo1 from '../../images/blueprint/logo1.png';
import logo2 from '../../images/blueprint/logo2.png';
import logo3 from '../../images/blueprint/logo3.png';
import logo4 from '../../images/blueprint/logo4.png';
import logo5 from '../../images/blueprint/logo5.png';
import logo6 from '../../images/blueprint/logo6.png';
import logo7 from '../../images/blueprint/logo7.png';
import logo8 from '../../images/blueprint/logo8.png';
import logo9 from '../../images/blueprint/logo9.png';
import logo10 from '../../images/blueprint/logo10.png';
import logo11 from '../../images/blueprint/logo11.png';
import logo12 from '../../images/blueprint/logo12.png';
import logo13 from '../../images/blueprint/logo13.png';
import logo14 from '../../images/blueprint/logo14.png';
import logo15 from '../../images/blueprint/logo15.png';
import logo16 from '../../images/blueprint/logo16.png';

class FeatureDescription extends Component {
  constructor(props) {
      super(props);
      this.state = {
          clients : [
            { id : 1, imgUrl : logo5},
            { id : 1, imgUrl : logo1},
            { id : 2, imgUrl : logo6},
              { id : 1, imgUrl : logo7},
              { id : 2, imgUrl : logo8},
              { id : 1, imgUrl : logo9},
              { id : 2, imgUrl : logo10},
              { id : 2, imgUrl : logo11},
              { id : 2, imgUrl : logo12},
              { id : 2, imgUrl : logo13},
              { id : 2, imgUrl : logo14},
              { id : 2, imgUrl : logo15},
              { id : 2, imgUrl : logo4},
              { id : 2, imgUrl : logo16},
              { id : 2, imgUrl : logo2},
              { id : 2, imgUrl : logo3},
        ]
      }
  }

    render() {
        return (
            <React.Fragment><ParallaxProvider>
            <section id="learnmore" className="bg-white pt-4 pb-4 blueprint-clients-section">
              <Container className="mt-0 ">
                <Row className="align-items-center">
                  <Col xs="12" lg={{size: 6, offset: 3}} className=" mb-5" >
                    <p className="h1 mb-2 text-center ">CLIENTS WE ARE SERVING</p>
                  </Col>
                  <Col lg={{size: 12}} xs={{size: 12}} className="clients-grid">
                    <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="300" className="circle circle-1"/>
                    <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="600" className="circle circle-2"/>
                    <div className="">
                    <Row className='all-clients'>
                        {this.state.clients.map((feat, i) => {
                            return  <Col lg="3" md="4" xs="4" className="p-md-3 single-client" key={i}  data-aos="zoom-in" data-aos-duration="1000" data-aos-delay={i*200}>
                                <img src={feat.imgUrl} className="img-fluid single-client-logo" alt="" />
                          </Col>
                        })
                        }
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
