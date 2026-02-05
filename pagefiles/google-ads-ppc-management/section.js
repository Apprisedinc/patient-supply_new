import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from 'reactstrap';

// Import images
import homeShape from '../../images/saas/home-shape.png';
import homeImg from '../../images/saas/home.png';
import ModalVideo from 'react-modal-video'


class Section extends Component {
  constructor(props) {
      super(props);
      this.state = {
          isOpen: false,
      }
      this.openModal = this.openModal.bind(this);
      this.timer = null;
    }
    componentDidMount() {
  //    this.timer = setTimeout(this.openModal, 5000)
    }

    componentWillUnmount() {
  //    clearTimeout(this.timer);
    }
  openModal() {
      this.setState({ isOpen: true });
  }

    render() {
        return (
            <React.Fragment>
                <section className="bg-home d-flex align-items-center" style={{ background: `url(${homeShape})`, backgroundPosition : "center center", height : "auto" }} id="home">                            <Container>
                                <Row className="justify-content-center">
                                    <Col lg="12" className="text-center mt-0 mt-md-5 pt-0 pt-md-5">
                                        <div className="title-heading margin-top-100">
                                            <h1 className="heading mb-3">Google Ads for Dental Practices</h1>
                                            <p className="para-desc mx-auto text-muted">Stay ahead of competing practices and acquire new patients using targeted Google Ads campaigns.</p>
                                            <div className="watch-video  mt-4 pt-2">
                                                <a href="#" onClick={this.props.action} className="btn btn-primary">Get a Quote <i className="mdi mdi-chevron-right"></i></a>
                                                <a href="#" onClick={this.openModal} className="video-play-icon watch text-dark mb-2 ml-3"><i className="mdi mdi-play play-icon-circle text-center d-inline-block mr-2 ml-1 rounded-pill text-white position-relative play play-iconbar"></i> WATCH VIDEO</a>
                                                <ModalVideo channel='youtube' isOpen={this.state.isOpen} videoId='10w4xbjKH4s' onClose={() => this.setState({isOpen: false})} />
                                            </div>
                                        </div>
                                        <div className="home-dashboard">
                                            <img src={homeImg} alt="" className="img-fluid" />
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
