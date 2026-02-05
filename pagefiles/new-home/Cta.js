// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Link from 'next/link';

// Import images
import bgImg from '../../images/new-homepage/apprised_home.jpg';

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
    openModal(e) {
        e.preventDefault();
        this.setState({ isOpen: true })
    }

    render() {
        return (
            <React.Fragment>
            <section className="section bg-cta apprised-cta" style={{ background : `url(${bgImg})`, backgroundPosition: 'center center' }} >
                    <Container>
                        <Row className="justify-content-center">
                            <Col xs="12" lg="8" className="text-center">
                                <div className="section-title">
                                    <p className="h4 title title-dark text-white text-uppercase mb-2">Stop leaving new patients on the table.</p>
                                    <p className="text-white para-desc mx-auto mb-5">We're a dental marketing team with proven experience helping practices grow. Learn more below.</p>
                                     <a  onClick={this.openModal} href="#" className="play-btn  mt-2 video-play-icon">
                                          <i className="mdi mdi-play title-dark text-white"></i>
                                    </a>
                                    <ModalVideo channel='youtube' isOpen={this.state.isOpen} videoId='DgpR-R7Dgrs' onClose={() => this.setState({isOpen: false})} />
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
