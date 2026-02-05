import React, { Component } from 'react';
import { Container, Row, Col, Form, FormGroup, Button } from "reactstrap";

//Import Image
import img from "../../images/onepage/bg.png";

import ModalVideo from 'react-modal-video'


class Section extends Component {
  constructor(props) {
      super(props);
      this.state = {
          isOpen: false,
          isOpen2: false,
      }
      this.openModal = this.openModal.bind(this);
      this.openModal2 = this.openModal2.bind(this);
      this.timer = null;
    }
    componentDidMount() {
//      this.timer = setTimeout(this.openModal, 5000)
    }

    componentWillUnmount() {
//      clearTimeout(this.timer);
    }
  openModal() {
      this.setState({ isOpen: true });
  }

  openModal2() {
      this.setState({ isOpen2: true });
  }

    render() {
        return (
            <React.Fragment>
                <section className="bg-home  d-flex align-items-center" style={{background: `url(${img}) center center`, height : "auto"}} id="home">
                    <Container>
                        <Row className="justify-content-center">
                            <Col md="9" className="text-center mt-0 mt-md-5 pt-0 pt-md-5">
                                <div className="title-heading margin-top-100">
                                      <h1 className="heading mb-3" data-aos="fade-up" data-aos-duration="1000"><span className="text-primary">Dental</span> SEO Services</h1>
                                    <p className="para-desc mx-auto" data-aos="fade-up" data-aos-duration="1400">Your dental practice can use SEO to drive new patients to your website, enabling you to be found online when people search for "dentist near me" and other dental services.</p>
                                    <div className="text-center subcribe-form mt-4 pt-2" data-aos="fade-up" data-aos-duration="1800">
                                    <h1 className="heading mb-3" data-aos="fade-up" data-aos-duration="1000"><span className="text-primary">What is</span> SEO? ⬇️ </h1>
                                    </div>
                                    <div className="watch-video  mt-4 pt-2">
                                        <a href="#" onClick={this.openModal} className="video-play-icon watch text-dark mb-2 ml-3"><i className="mdi mdi-play play-icon-circle text-center d-inline-block mr-2 ml-1 rounded-pill text-white position-relative play play-iconbar"></i> NATIONAL SEO</a>
                                        <a href="#" onClick={this.openModal2} className="video-play-icon watch text-dark mb-2 ml-3"><i className="mdi mdi-play play-icon-circle text-center d-inline-block mr-2 ml-1 rounded-pill text-white position-relative play play-iconbar"></i> LOCAL SEO</a>
                                        <ModalVideo channel='youtube' isOpen={this.state.isOpen} videoId='n8QpRjPqb44' onClose={() => this.setState({isOpen: false})} />
                                        <ModalVideo channel='youtube' isOpen={this.state.isOpen2} videoId='Rs88tM9ZGwY' onClose={() => this.setState({isOpen2: false})} />
                                    </div>

                                </div>

                                <div className="home-dashboard onepage-hero" data-aos="fade-up" data-aos-duration="2200">
                                    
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
