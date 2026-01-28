// React basic and bootstrap
import React, { Component } from 'react';
import Typist from 'react-typist';
import Link from 'next/link';
import ScrollspyNav from './ScrollspyNav';
import TypistLoop from 'react-typist-loop'
import ModalVideo from 'react-modal-video'

// Import  Images
import topDots from '../../images/landing/top-dots.png';
import topBg from '../../images/landing/top-bg.png';
import topImage from '../../images/landing/top-image.png';
import topFeature1 from '../../images/landing/top-feature-1.jpg';
import topFeature2 from '../../images/landing/top-feature-2.jpg';
import topFeature2Overlay from '../../images/landing/top-feature-2-overlay.png';
import topFeature3 from '../../images/landing/top-feature-3.jpg';
import topFeature3Overlay from '../../images/landing/top-feature-3-overlay.png';
import { Container, Row, Col } from 'reactstrap';

class Slider extends Component {

      constructor(props) {
        super(props);
        this.state = {
            isOpen: false
        }
        this.openModal = this.openModal.bind(this);
        this.timer = null;
      }
      componentDidMount() {
      }

      componentWillUnmount() {
        clearTimeout(this.timer);
      }
      openModal() {
          this.setState({ isOpen: true })
      }

    render() {
        return (
            <React.Fragment>
            <section className=" bg-half-170 border-bottom d-table w-100 " id="landing" style={{"backgroundImage": "url("+topBg+")"}}>
                    <div className="home-center">
                        <div className="home-desc-center">
                            <Container>
                                <Row className="align-items-center">
                                <Col lg="6" md="6">
                                    <div className="title-heading mt-4">
                                        <h1 className=" mb-3">Improve the bottom line for your <span className="text-primary">accounting firm</span></h1>
                                        <p className="para-desc text-muted">Increase your visibility, expand your client base, build a strong reputation, stay top of mind and more</p>
                                        <Row className="align-items-center">
                                            <Col lg="6" md="6">
                                              <p className="h5">Be more visible</p>
                                              <p className=" text-muted">Get found on search engines, Facebook, Instagram and more</p>
                                            </Col>
                                            <Col lg="6" md="6">
                                              <p className="h5">Save time</p>
                                              <p className=" text-muted">Automated text and email campaigns help you save time and keep you top of mind</p>
                                            </Col>
                                            <Col lg="6" md="6">
                                              <p className="h5">Manage reviews</p>
                                              <p className=" text-muted">Generate and manage reviews from one place</p>
                                            </Col>
                                            <Col lg="6" md="6">
                                              <p className="h5">And so much more</p>
                                              <p className=" text-muted">Everything you need to manage and grow your accounting firm from a singular platform</p>
                                            </Col>
                                        </Row>
                                        <div className="mt-4 pt-2 watch-video">
                                          <ScrollspyNav
                                                scrollTargetIds={["services"]}
                                                activeNavClass="active"
                                                scrollDuration="800"
                                                headerBackground="true">
                                                 <a href="#services" className="btn btn-primary rounded mouse-down mr-2 mb-2">
                                                     Plans & Pricing
                                                  </a>
                                                  <a href="#" onClick={this.openModal} className="video-play-icon watch text-dark mb-2 ml-3">Watch Video <i className="mdi mdi-play play-icon-circle text-center d-inline-block mr-2 ml-1 rounded-pill text-white position-relative play play-iconbar"></i> </a>


                                              </ScrollspyNav>

                                        </div>
                                    </div>
                                </Col>
                                <Col lg={{size:"6"}} md={{size:"6"}} className="landing-top-right mt-4 mt-sm-0 pt-2 pt-sm-0" >
                                    <div class="circles circle-1"></div>
                                    <div class="circles circle-2"></div>
                                    <img src={topDots} className=" mover top-dots" alt="" />
                                    <img src={topImage} className="img-fluid  " alt="" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="0"/>
                                </Col>
                                <Col className="my-5" lg={{size: "8", offset: 2}}>
                                  <p className="h2 text-center">Everything you need to manage and grow your accounting firm from one platform</p>
                                </Col>
                                <Col lg="4" md="6" className="d-none d-md-block top-feature top-feature-1" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="0">
                                    <div className="image-info">
                                      <img src={topFeature1} className="img-fluid feature-img" alt="" />
                                    </div>
                                    <p className="h3  mt-2">Be more visible</p>
                                    <p className="feature-info">Get found on search engines, Facebook, Instagram and more</p>
                                </Col>
                                <Col lg="4" md="6" className="d-none d-md-block top-feature top-feature-2"  data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
                                    <div className="image-info">
                                      <img src={topFeature2Overlay} className="image-overlay mover" alt="" />
                                      <img src={topFeature2} className="img-fluid mt-5 feature-img" alt="" />
                                    </div>
                                    <p className="h3 mt-2">Save time</p>
                                    <p className="feature-info">Automated text and email campaigns help you save time and keep you top of mind</p>
                                </Col>
                                <Col lg="4" md="6" className="d-none d-md-block top-feature top-feature-3"  data-aos="fade-up" data-aos-duration="1000" data-aos-delay="600">
                                    <div className="image-info pt-5">
                                      <img src={topFeature3Overlay} className="image-overlay " alt="" />
                                      <img src={topFeature3} className="img-fluid mt-5  feature-img" alt="" />
                                    </div>
                                    <p className="h3  mt-2">Manage reviews</p>
                                    <p className="feature-info">Generate and manage reviews from one place</p>
                                </Col>
                                </Row>
                                <ModalVideo channel='youtube' isOpen={this.state.isOpen} videoId='qrsvMxhUWww' onClose={() => this.setState({ isOpen: false })} />

                            </Container>
                        </div>
                    </div>
                </section>
            </React.Fragment>
        );
    }
}

export default Slider;
