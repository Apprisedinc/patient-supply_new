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
{   /*         <YoutubeBackground className="bg-video" videoId={'COv-TEtLrAg'} overlay={'rgb(0,21,171,0.73)'}            > */}
            <section className=" bg-half-170 border-bottom d-table w-100 " id="conversion" style={{backgroundImage: "url("+topBg  +")"}}>
                    <div class="circles circle-1"></div>
                    <div class="circles circle-2"></div>
                    <img src={topDots} className=" mover top-dots" alt="" />
                    <div className="home-center">
                            <Container>
                                <Row className="align-items-center">
                                <Col lg="6" md="6" className="slider-left">
                                    <div className="title-heading mt-4">
                                        <h1 className="main-title text-white mb-3">The Conversion Driven Website Framework</h1>
                                        <p className="main-desc  ">A revolutionary framework to attract, capture, nurture and convert cold prospects into high paying clients.</p>
                                    </div>
                                </Col>
                                <Col lg={{size:"6"}} md={{size:"6"}} className="landing-top-right p-0 m-0 " >
                                    <Funnel data-aos="fade-left" data-aos-duration="1000" data-aos-delay="0"/>
                                </Col>
                                </Row>
                                <ModalVideo channel='youtube' isOpen={this.state.isOpen} videoId='qrsvMxhUWww' onClose={() => this.setState({ isOpen: false })} />

                            </Container>
                    </div>
                    <ScrollspyNav
                          scrollTargetIds={["learnmore"]}
                          activeNavClass="active"
                          scrollDuration="800"
                          headerBackground="true"><a className='cta-button' data-aos="fade-right" data-aos-duration="1000" data-aos-delay="1000" href="#learnmore">Triple your leads in 60 days or less. <i className="mdi mdi-arrow-right"/></a>                    <a href="#learnmore" class="scroll-to-see">Scroll to see more <i className="mdi mdi-arrow-down"/></a>
</ScrollspyNav>

                </section>
            </React.Fragment>
        );
    }
}

export default Slider;
