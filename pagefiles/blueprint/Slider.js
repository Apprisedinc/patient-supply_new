// React basic and bootstrap
import React, { Component } from 'react';
import Typist from 'react-typist';
import Link from 'next/link';
import dynamic from 'next/dynamic';


import ScrollspyNav from './ScrollspyNav';
import TypistLoop from 'react-typist-loop'
import ModalVideo from 'react-modal-video'

const YoutubeBackground = dynamic(
  () => import("react-youtube-background"),
  // No need for SSR, when the module includes a library that only works in the
  // browser.
  { ssr: false }
);

const Funnel = dynamic(
  () => import("./funnel"),
  // No need for SSR, when the module includes a library that only works in the
  // browser.
  { ssr: false }
);



// Import  Images
import blueprint from '../../images/blueprint/blueprint_tradesman.jpg';

import topDots from '../../images/conversion/top-dots.png';
import topBg from '../../images/conversion/header.jpg';
import topImage from '../../images/conversion/framework.png';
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
              <section className="  border-bottom d-table w-100 " id="blueprint">
                    <div class="circles circle-1"></div>
                    <div class="circles circle-2"></div>
                    <img src={topDots} className=" mover top-dots" alt="" />
                    <div className="home-center">
                            <Container>
                                <Row className="align-items-center">
                                <Col lg="6" md="6" xs={{size:"12", order:1}} className="slider-left">
                                    <div className="title-heading mt-2">
                                      <h1 className="main-title text-white mb-3">Conversion Driven Website Blueprint</h1>
                                      <p className="main-desc  ">The <strong>Blueprint</strong> that shows you how to get <strong>60+ Leads per month</strong> from your <strong>Website</strong></p>
                                      <ScrollspyNav
                                            scrollTargetIds={["blueprintdownload"]}
                                            activeNavClass="active"
                                            scrollDuration="800"
                                            headerBackground="true">

                                      <a className='btn btn-yellow' data-aos="fade-right" data-aos-duration="1000" data-aos-delay="1000" href="#blueprintdownload">DOWNLOAD THE BLUEPRINT </a>                                              </ScrollspyNav>

                                    </div>
                                </Col>
                                <Col lg={{size:"6"}} md={{size:"6"}} xs={{size:"12", order:2}} className="landing-top-right" >
                                    <img src={blueprint} className='img-fluid rounded' data-aos="fade-left" data-aos-duration="1000" data-aos-delay="0"/>
                                </Col>
                                </Row>
                            </Container>
                    </div>

                </section>
            </React.Fragment>
        );
    }
}

export default Slider;
