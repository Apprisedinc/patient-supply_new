// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Link from 'next/link';

//Import Components
import SectionTitle from "../../components/Shared/section-title";
import Feature from "../../components/Shared/Feature";
import SectionTitleLeft from "../../components/Shared/section-title-left";
import KeyFeatureBox from "../../components/Shared/key-feature-box";
import Counter2 from "../../components/Shared/counter2";

// Modal Video
import ModalVideo from 'react-modal-video';

// import images
import bg from '../../images/conversion/book-bg.jpg';
import videoIcon from '../../images/conversion/video-icon.png';
import about from '../../images/conversion/book-video.jpg';
import dots from '../../images/conversion/book-dots.png';

class Features extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isOpen: false,
        }
        this.openModal = this.openModal.bind(this);
    }

    openModal(e) {
        e.preventDefault();
        this.setState({ isOpen: true })
    }

    componentDidMount(){
        var featureboxes = document.getElementsByName("featurebox");
        for(var i=0; i<featureboxes.length; i++) {
            featureboxes[i].classList.add("mt-5");
        }

        var keyfeatures = document.getElementsByName("keyfeature");
        for(var j=0; j<keyfeatures.length; j++) {
            keyfeatures[j].classList.remove("mt-4");
            keyfeatures[j].classList.remove("pt-2");
            keyfeatures[j].classList.add("mb-4");
            keyfeatures[j].classList.add("pb-2");
        }
    }
    render() {
        return (
            <React.Fragment>
                <section className="section funnel-video-section-2">
                      <div class="circles circle-1"></div>
                    <Container  className="">
                        <Row className="align-items-center">
                            <Col lg={{size:"5",}}  md="5">
                              <div className="section-title">
                                <p className="h5 mb-4 ">CASE STUDY</p>
                                <p className="h2 text-primary mb-4 ">How to Generate Leads using Facebook Retargeting</p>
                                  <Link href="/book"><a className="btn btn-light mt-3 text-primary d-none d-lg-inline-block">Book Strategy Call</a></Link>
                              </div>

                            </Col>

                            <Col lg={{size:"7"}} md="7" className="mt-4 pt-2 mt-sm-0 pt-sm-0">

                                <div className="position-relative image-block"  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200">
                                  <div class="embed-responsive embed-responsive-3by2 w-100" style={{zIndex: 2, overflow: 'hidden', borderRadius: '15px'}}>
                                    <iframe src="https://player.vimeo.com/video/527936588" width="640" height="426" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
                                  </div>
                                </div>
                                <img src={dots} className=" mover book-dots" alt="" />

                            </Col>
                            <Col className="d-lg-none mt-5">
                              <Link href="/book"><a className="btn btn-primary d-block mx-auto">Book Strategy Call</a></Link>

                            </Col>

                        </Row>
                    </Container>
                    </section>
            </React.Fragment>
        );
    }
}

export default Features;
