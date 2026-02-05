// React basic and bootstrap
import React, { Component } from 'react';
import Typist from 'react-typist';
import Link from 'next/link';
import ScrollspyNav from './ScrollspyNav';
import TypistLoop from 'react-typist-loop'
import ModalVideo from 'react-modal-video'

import { Container, Row, Col } from 'reactstrap';
import FacePop from './iframe';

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
        <section className="border-bottom d-table w-100 apprised-hero pt-md-4" id="hero">
          <div className="home-center">

            <div className="home-desc-center">

              <Container>
                <Row className="align-items-center">
                  <Col lg={{ size: "6", order: "1" }} >
                    <div className="title-heading px-4 mt-5 pt-5 mt-md-5 pt-md-5">
                      <p className="h1 heading mb-3 pb-1  " data-aos="fade-right" data-aos-duration="800" data-aos-delay="0">Grow Your<br className="d-sm-none" /> Dental Practice 🚀</p>
                      <div className="mb-3" data-aos="fade-right" data-aos-duration="800" data-aos-delay="100">
                        <p className="h6">Schedule a Demo Drive or Take a 30 Second Assessment</p>
                        <p className="">Not interested in either option? Feel free to visit our website and learn more about our dental marketing services.</p>
                      </div>
                      <Link href="/marketing-assessment" ><a className="btn px-3 btn-primary" data-aos="fade-right" data-aos-duration="800" data-aos-delay="250">Get My Free Dental Marketing Plan <i className="mdi mdi-key-outline"></i></a></Link>
                      <div className="expand-reach d-none d-sm-block p-3 mt-md-5 mb-md-5" data-aos="fade-up" data-aos-duration="800" data-aos-delay="300">
                        <span><i className="mdi mdi-magnify mr-1  reach-zoom"></i> <span className="reach-text"><TypistLoop interval={0}>{[
                          'Attract new patients',
                          'Fill your schedule',
                          'Grow your practice',
                          'Expand your reach',
                        ].map(text => <Typist key={text} startDelay={500}>{text}<Typist.Backspace count={text.length} delay={1000} /></Typist>)}
                        </TypistLoop></span></span></div>
                    </div>
                  </Col>
                  <Col lg={{ size: "6", order: "2" }} className="mt-0 px-0 text-center home-video">
                    <div className="mx-auto mt-lg-5" data-aos="fade-up" data-aos-duration="800" data-aos-delay="400">
                      <FacePop />
                    </div>
                  </Col>

                </Row>

              </Container>
            </div>
          </div>
        </section>
      </React.Fragment>
    );
  }
}

export default Slider;
