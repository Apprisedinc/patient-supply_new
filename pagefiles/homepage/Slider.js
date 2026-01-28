// React basic and bootstrap
import React, { Component } from 'react';
import Typist from 'react-typist';
import Link from 'next/link';
import ScrollspyNav from './ScrollspyNav';
import TypistLoop from 'react-typist-loop'
import ModalVideo from 'react-modal-video'

// Import  Images
import rocket from '../../images/rocket.svg';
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
        this.timer = setTimeout(this.openModal, 5000)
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
            <section className="bg-light bg-half-170 border-bottom d-table w-100 main-home" id="home">
                    <div className="home-center">
                        <div className="home-desc-center">
                            <Container>
                                <Row className="align-items-center">
                                <Col lg="7" md="7">
                                    <div className="title-heading mt-4">
                                        <h1 className="heading mb-3">Grow Your Business Online Using <span className="element text-primary">
                                        <TypistLoop interval={0}>{[
                                          'Search Engine Optimization',
                                          'Website Development',
                                          'Google PPC Ads',
                                          'Paid Social Media Ads',
                                          'SMM Content Creation',
                                  ].map(text => <Typist key={text} startDelay={500}>{text}<Typist.Backspace count={text.length} delay={1000} /></Typist>)}
                                  </TypistLoop>
                                  </span> Solutions</h1>
                                        <p className="para-desc text-muted">With <span className="text-primary font-weight-bold">Award Winning</span> Web Design, SEO and PPC.<br/>Ranked #1 by Revenue Partners 2020.</p>
                                        <div className="mt-4 pt-2">
                                          <ScrollspyNav
                                                scrollTargetIds={["services"]}
                                                activeNavClass="active"
                                                scrollDuration="800"
                                                headerBackground="true">
                                                 <a href="#services" className="btn btn-primary rounded mouse-down mr-2 mb-2">
                                                    <i className="mdi mdi-arrow-down-drop-circle"></i> Our Services
                                                  </a>
                                                  <a href="#" onClick={this.props.action} className="btn btn-outline-primary rounded mb-2"><i className="mdi mdi-email"></i> Get a Quote </a>

                                              </ScrollspyNav>

                                        </div>
                                    </div>
                                </Col>
                                    <Col lg={{size:"5", order:"2"}} md={{size:"5", order:"2"}} className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                                        <img src={rocket} className="img-fluid mover " alt="" />
                                        <div className="play-icon">
                                            <a href="#" onClick={this.openModal} className="play-btn video-play-icon">
                                                <i className="mdi mdi-play text-primary rounded-pill bg-white shadow"></i>
                                            </a>
                                        </div>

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
