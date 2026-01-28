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
import blueprint from '../../images/blueprint/blueprint_tradesman.jpg';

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
                <section className="section blueprint-cta">
                    <div className="half-bg" style={{backgroundImage: "url("+bg+")"}}>
                      <div class="circles circle-1"></div>
                    </div>
                    <Container  className="">
                        <Row className="align-items-center">
                            <Col lg={{size:"6", order:1}} md="5" className="mt-4 pt-2 mt-sm-0 pt-sm-0">
                                <div className="position-relative image-block"  data-aos="fade-right" data-aos-duration="1000" data-aos-delay="0">
                                    <img src={blueprint} className="w-100 img-fluid mx-auto d-block" alt="" />
                                </div>
                                <img src={dots} className=" mover book-dots" alt="" />

                            </Col>


                            <Col lg={{size:"6", order: 2}} md="5">
                              <div className="section-title">
                                <p className="explained-title text-white mb-4 ">Download The Blueprint Before We Remove It FOREVER</p>
                                <p className="explained-desc text-white mb-4 ">The Blueprint that shows you how to get 60+ Leads per month from your Website</p>
                                <a href="#blueprintdownload" className="btn btn-yellow    mx-auto">Download Now</a>
                              </div>

                            </Col>

                            <Col className="d-lg-none mt-5">


                            </Col>

                        </Row>
                    </Container>
                    </section>
            </React.Fragment>
        );
    }
}

export default Features;
