// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';

import bgImg from '../../images/portfolio/allsites.jpg';

// Modal Video
import ModalVideo from 'react-modal-video'

class Cta extends Component {

    constructor(props) {
        super(props);
        this.state = {
            isOpen: false,
        }
        this.openModal = this.openModal.bind(this)
    }

    openModal() {
        this.setState({ isOpen: true })
    }

    render() {
        return (
            <React.Fragment>
                <section className="section bg-cta allsites-scroll" style={{ background : `url(${bgImg})`, backgroundPosition: 'center center' }} >
                <div className="bg-overlay"></div>
                    <Container>
                        <Row className="justify-content-center">
                            <Col xs="12" className="text-center">
                                <div className="section-title">
                                    <h4 className="title title-dark text-white mb-4">Content copywriting & development included.</h4>
                                    <p className="text-light para-dark para-desc mx-auto">Start working with us.</p>
                                    <a href="#" onClick={this.props.action} className="play-btn border border-light mt-2 video-play-icon">
                                        <i className="mdi mdi-play text-white title-dark"></i>
                                    </a>

                                    <ModalVideo channel='vimeo' isOpen={this.state.isOpen} videoId='287684225' onClose={() => this.setState({isOpen: false})} />
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Cta;
