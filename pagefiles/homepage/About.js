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
import pen from '../../images/icon/pen.svg';
import video from '../../images/icon/video.svg';
import intellectual from '../../images/icon/intellectual.svg';
import about from '../../images/big-logo.png';

import Asset190 from '../../images/illustrator/Asset190.svg';
import Asset189 from '../../images/illustrator/Asset189.svg';
import Asset186 from '../../images/illustrator/Asset186.svg';
import Asset187 from '../../images/illustrator/Asset187.svg';

class Features extends Component {
    constructor(props) {
        super(props);
        this.state = {
            features : [
                { id : 1, imgUrl : pen, title : "Design & Development", description : "Nisi aenean vulputate eleifend tellus vitae eleifend enim a Aliquam aenean elementum semper." },
                { id : 2, imgUrl : video, title : "Management & Marketing", description : "Allegedly, a Latin scholar established the origin of the text by established compiling unusual word." },
                { id : 3, imgUrl : intellectual, title : "Stratagy & Research", description : "It seems that only fragments of the original text remain in the Lorem Ipsum fragments texts used today." },
            ],
            features_Line : [
                { title : "Get more results" },
                { title : "We do everything for you" },
                { title : "Ongoing optimizations" },
            ],
            keyfeatures : [
                { icon : "mdi-responsive", title : "Custom-built websites" },
                { icon : "mdi-internet-explorer", title : "Template websites" },
                { icon : "mdi-cryengine", title : "Rank №1 On Google" },
                { icon : "mdi-instagram", title : "Social Media Management" },
                { icon : "mdi-cube-outline", title : "Account Managers" },
                { icon : "mdi-google", title : "Google Ads Certified" },
                { icon : "mdi-facebook", title : "Facebook Certified" },
                { icon : "mdi-settings-outline", title : "Graphic Design" },
                { icon : "mdi-sass", title : "Free Content Trial" },
            ],
            counters : [
                { title : "Projects", image : Asset190, start : 0, value : 475, postfix : "+" },
                { title : "Awards", image : Asset189, start : 0, value : 9, postfix : "+" },
                { title : "Ad Spend Managed", image : Asset186, start : 0, value : 1650, postfix : "K+", prefix : "m$" },
                { title : "Impressions", image : Asset187, start : 0, value : 325, postfix : "M+" },
            ],
            isOpen: false,
        }
        this.openModal = this.openModal.bind(this);
    }

    openModal() {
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
            <section className="section bg-black  text-white">

            <Container className="">
                <Row className="justify-content-center">
                    <Col xs="12" className="text-center">
                        <div className="section-title mb-4 pb-2">
                            <p className="h4 title mb-4"><span className="text-primary">Apprised</span> Marketing in Numbers</p>
                            <p className=" para-desc mx-auto mb-0">We are a data driven company. So here's our data.</p>
                        </div>
                    </Col>
                </Row>
                <Row id="counter">
                    {/* counter */}
                    <Counter2 counters={this.state.counters} />
                </Row>
            </Container>
            <Container className="mt-100 mt-60 text-body">
                <Row>
                    {/* keyfeatures */}
                    <KeyFeatureBox keyfeatures={this.state.keyfeatures} />
                </Row>
            </Container>

        </section>
                <section className="section bg-light">
                    <ModalVideo channel='youtube' isOpen={this.state.isOpen} videoId='BuCaPK4F27Y' onClose={() => this.setState({isOpen: false})} />
                    <Container className="">
                        <Row className="align-items-center">
                            <Col lg="5" md="5">
                                <div className="position-relative">
                                    <img src={about} className="rounded img-fluid mx-auto d-block" alt="" />
                                    <div className="play-icon">
                                        <a href="#" onClick={this.openModal}  className="play-btn video-play-icon">
                                            <i className="mdi mdi-play text-primary rounded-pill bg-white shadow"></i>
                                        </a>
                                    </div>
                                </div>
                            </Col>

                            <Col lg="7" md="7" className="mt-4 pt-2 mt-sm-0 pt-sm-0">
                                <div className="section-title ml-lg-4">
                                <SectionTitleLeft
                                    title = "Why Apprised Marketing?"
                                    desc = "One thing that is unique to Apprised is it's a combination of both talent and technology. This allows you to focus you on running your business while we focus on driving you business."
                                    features = {this.state.features_Line}
                                    class = "mdi-18px h4 mr-2"
                                />
                                    <a href="#" onClick={this.props.action} className="btn btn-primary mt-3">Get Started <i className="mdi mdi-chevron-right"></i></a>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                    </section>
            </React.Fragment>
        );
    }
}

export default Features;
