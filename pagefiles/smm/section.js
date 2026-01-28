import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';

// import images
import services from "../../images/social/3.png";
import img2 from '../../images/app/calender.png';

// Modal Video
import ModalVideo from 'react-modal-video'

class Section extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isOpen: false,
        }
        this.openModal = this.openModal.bind(this)
        this.timer = null;
      }
      componentDidMount() {
    //    this.timer = setTimeout(this.openModal, 5000)
      }

      componentWillUnmount() {
  //      clearTimeout(this.timer);
      }
    openModal() {
        this.setState({ isOpen: true })
    }
    render() {
        return (
            <React.Fragment>
                <section className="bg-light bg-half-170 d-table w-100 overflow-hidden" id="home">
                            <Container>
                                <Row className="align-items-center">
                                    <Col lg={7} md={7}>
                                        <div className="title-heading mt-4">
                                            <h1 className="heading mb-3">Social Media Content Creation</h1>
                                            <p className="para-desc text-muted">Your social media content is an important aspect of your brand experience. Our team at Apprised Marketing offers targeted social media content for your brand that perfectly aligns with your audience and their needs.</p>
                                            <div className="watch-video mt-4 pt-2">
                                                <a href="#about" className="btn btn-primary mb-2 mr-2">See Details</a>
                                                <a  onClick={this.openModal} href="#" className="video-play-icon watch text-dark mb-2"><i className="mdi mdi-play play-icon-circle text-center d-inline-block mr-2 rounded-pill title-dark text-white position-relative play play-iconbar"></i> WATCH VIDEO</a>
                                                <ModalVideo channel='youtube' isOpen={this.state.isOpen} videoId='G6wKaXM3ryc' onClose={() => this.setState({isOpen: false})} />
                                            </div>
                                        </div>
                                    </Col>

                                    <Col lg={5} md={5} className="mt-4 pt-2 mt-sm-0 pt-sm-0">
                                    <div className="classic-app-image position-relative">
                                        <div className=" position-relative">
                                            <img src={services} className="img-fluid  mx-auto d-block " alt=""/>
                                        </div>
                                        <div className="app-images d-none d-md-block">
                                            <img src={img2} className="img-fluid mover" alt=""/>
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
