import React, { Component } from 'react';
import { Container, Row, Col } from "reactstrap";

import CountUp from 'react-countup';

// Modal Video
import ModalVideo from 'react-modal-video'

class CTA extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isOpen: false
        }
        this.openModal = this.openModal.bind(this);
    }
    openModal() {
        this.setState({ isOpen: true })
    }
    render() {
        return (
            <React.Fragment>
                <Container className="pt-4 mt-100 mt-60">
                    <Row className="justify-content-center" id="counter">
                        <Col xs="12" className="text-center">
                            <div className="section-title">
                                <h4 className="title mb-4">More than <span className="text-primary"><span className="counter-value"><CountUp end={95} delay={5} /></span></span> clients are using Apprised to grow their social media</h4>
                                <p className="text-muted para-desc mx-auto mb-0">Submit Form and let us help your business take complete advantage of Facebook and Instagram ads.</p>
                                <div className="watch-video mt-4">
                                    <a href="#" onClick={this.props.action}  className="btn btn-primary mb-2 mr-2">Get Started <i className="mdi mdi-chevron-right"></i></a>
                                    <a href="#"   onClick={this.openModal}  className="video-play-icon watch title-dark text-dark mb-2"><i className="mdi mdi-play play-icon-circle text-center d-inline-block mr-2 rounded-pill text-white title-dark position-relative play play-iconbar"></i> WATCH VIDEO</a>

                                </div>
                            </div>
                        </Col>
                    </Row>
                    <ModalVideo channel='youtube' isOpen={this.state.isOpen} videoId='G6wKaXM3ryc' onClose={() => this.setState({ isOpen: false })} />
                </Container>
            </React.Fragment>
        );
    }
}

export default CTA;
