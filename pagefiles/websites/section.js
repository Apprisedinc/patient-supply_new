import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';

// Import Images
import workingWithComputerImg from '../../images/illustrator/Startup_SVG.svg';

// Modal Video
import ModalVideo from 'react-modal-video'

class Section extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isOpen: false,
        }
        this.openModal = this.openModal.bind(this);
    }
    openModal() {
        this.setState({ isOpen: true });
    }
    render() {
        return (
            <React.Fragment>
                <section className="bg-half-170 border-bottom agency-wrapper d-table w-100" id="home">
                            <Container>
                                <Row className="align-items-center">
                                <Col lg={5} md={{size:5, order:1}} xs={{order:1}} className="mt-4 pt-2 mt-sm-0 pt-sm-0">
                                    <img src={workingWithComputerImg} className="img-fluid" alt="" />
                                </Col>
                                    <Col lg={7} md={{size:7, order:2}} xs={{order:2}}>
                                        <div className="title-heading mt-4 ml-lg-5">
                                            <p className="h1 heading mb-3">Get a Website That <span className="text-primary">Works For You</span></p>
                                            <p className="para-desc text-muted">Your website is the center of all of your online activities. It's where you make money, or lose it. We develop beautiful, responsive, and user-friendly websites that help you generate the most conversions.</p>
                                            <div className="watch-video mt-4 pt-2">
                                                <a href="#info" className="btn btn-primary">Learn More <i className="mdi mdi-chevron-right"></i></a>
                                                <a href="#" onClick={this.openModal} className="video-play-icon watch text-dark mb-2 ml-3"><i className="mdi mdi-play play-icon-circle text-center d-inline-block mr-2 ml-1 rounded-pill text-white position-relative play play-iconbar"></i> WATCH VIDEO</a>
                                                <ModalVideo channel='youtube' isOpen={this.state.isOpen} videoId='BuCaPK4F27Y' onClose={() => this.setState({isOpen: false})} />
                                            </div>
                                        </div>
                                    </Col>
                                </Row>
                            </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Section;
