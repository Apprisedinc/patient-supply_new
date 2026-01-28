// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Link from 'next/link';

// Import images
import bgImg from '../../images/portfolio/allsites.jpg';

// Modal Video
import ModalVideo from 'react-modal-video'


class Cta extends Component {

    constructor(props) {
        super(props);
        this.state = {
            isOpen: false
        }
        this.openModal = this.openModal.bind(this)
      }
      componentDidMount() {
      }

      componentWillUnmount() {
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
                                    <p className="h4 title title-dark text-white mb-4">Stop leaving money on the table.</p>
                                    <p className="text-light para-dark para-desc mx-auto">We're an in-house team of passionate marketing experts and highly intelligent business analysts.</p>
                                     <a  onClick={this.openModal} href="#" className="play-btn border border-light mt-2 video-play-icon">
                                          <i className="mdi mdi-play title-dark text-white"></i>
                                    </a>
                                    <ModalVideo channel='youtube' isOpen={this.state.isOpen} videoId='qrsvMxhUWww' onClose={() => this.setState({isOpen: false})} />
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
