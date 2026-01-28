// React basic and bootstrap
import React, { Component } from 'react';
import Typist from 'react-typist';
import Link from 'next/link';
import ScrollspyNav from './ScrollspyNav';
import TypistLoop from 'react-typist-loop'
import ModalVideo from 'react-modal-video'

// Import  Images
import rocket from '../../images/packages/header-pic.png';
import video1 from '../../images/packages/4_Stars.webm';
import video2 from '../../images/packages/4_Stars.mp4';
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
            <section className="border-bottom d-table w-100 main-packages pt-md-4 pb-md-5" id="packages">
                    <div className="home-center">
                        <div className="home-desc-center">
                            <Container>
                                <Row className="align-items-center">
                                <Col lg="7" md="7" >
                                    <div className="title-heading mt-2 mt-md-5 pt-md-5">
                                        <p className="h1 heading mb-0 pb-1 font-weight-normal" data-aos="fade-right" data-aos-duration="800" data-aos-delay="0">WE FIND YOUR <br className="d-sm-none"/><span className="text-primary font-weight-bold">NEXT</span> CUSTOMER</p>
                                        <div className="word-explain mb-md-5 py-1 pl-3" data-aos="fade-right" data-aos-duration="800" data-aos-delay="200">
                                          <p className="word-name">apprise <span className="word-type">(verb)</span></p>
                                          <p className="word-desc mb-0">to tell or inform someone about something</p>
                                          <p className="word-desc mb-0">I was Apprised that they offer services in this area.</p>
                                        </div>
                                        <div className="expand-reach d-none d-sm-block p-3 mt-md-5 mb-md-5" data-aos="fade-up" data-aos-duration="800" data-aos-delay="300">
                                          <span><i className="mdi mdi-magnify mr-1  reach-zoom"></i> <span className="reach-text"><TypistLoop interval={0}>{[
                                            'Attract new customers',
                                            'Add to your bottom line',
                                            'Scale up your revenue',
                                            'Expand your reach',
                                  ].map(text => <Typist key={text} startDelay={500}>{text}<Typist.Backspace count={text.length} delay={1000} /></Typist>)}
                                  </TypistLoop></span></span></div>
                                    </div>
                                </Col>
                                    <Col lg={{size:"5", order:"2"}} md={{size:"5", order:"2"}} className="mt-0 pt-0 text-center packages-img">
                                        <div className="circles">
                                          <div className="circle-1">
                                          </div>
                                          <div className="circle-2">
                                          </div>
                                          <div className="circle-3">
                                          </div>
                                        </div>
                                        <div className="packages-img-inner" data-aos="fade-up" data-aos-duration="800" data-aos-delay="400">
                                          <img className="img-fluid mover"  src={rocket} / >
                                        </div>
                                    </Col>
                                    <Col lg="7" md="7" className="my-5 py-3 d-flex d-sm-none">
                                          <div className="expand-reach  d-sm-none p-2 mt-md-5 mb-md-5 ">
                                            <span><i className="mdi mdi-magnify mr-1  reach-zoom"></i> <span className="reach-text"><TypistLoop interval={0}>{[
                                              'Attract new customers',
                                              'Add to your bottom line',
                                              'Scale up your revenue',
                                              'Expand your reach',
                                    ].map(text => <Typist key={text} startDelay={500}>{text}<Typist.Backspace count={text.length} delay={1000} /></Typist>)}
                                    </TypistLoop></span></span></div>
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
