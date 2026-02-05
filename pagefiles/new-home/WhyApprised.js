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
import about from '../../images/new-homepage/why-apprised-marketing.png';

import Asset190 from '../../images/illustrator/Asset190.svg';
import Asset189 from '../../images/illustrator/Asset189.svg';
import Asset186 from '../../images/illustrator/Asset186.svg';
import Asset187 from '../../images/illustrator/Asset187.svg';

class Features extends Component {
    constructor(props) {
        super(props);
        this.state = {
            features_Line : [
                { title : "World Class Team of Talent" },
                { title : "Proven National Success" },
                { title : "We treat you like family" },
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
                { title : "Ad Spend Managed", image : Asset186, start : 0, value : 2.3, postfix : "M+", prefix : "m$" },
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
                <section className="section why-apprised-marketing">
                    <Container className="">
                        <Row className="align-items-center">
                            <Col lg="6" md="6">
                                <div className="text-center position-relative">
                                    <img src={about} className="rounded img-fluid mx-auto d-block" alt="" />
                                </div>
                            </Col>

                            <Col lg="6" md="6" className="pt-2 mt-sm-0 pt-sm-0">
                                <div className="section-title ml-lg-4">
                                <p className="h2 text-uppercase  mb-2">Why Apprised Marketing?</p>
                                <p className="">We don't just create websites and digital marketing campaigns. We create world class marketing experiences that attract, capture and nurture patients into booking appointments at your dental practice.</p>
                                <ul className="list-unstyled feature-list h3 mb-2 font-weight-bold" name="featurelines">
                                    {
                                        this.state.features_Line.map((feature, key) =>
                                            <li key={key} className="mb-2"><i className={"mdi mdi-check text-success mdi-24px mr-2"}></i>{feature.title}</li>
                                        )
                                    }
                                </ul>
                                
                                    <Link href="/marketing-assessment"><a className="btn btn-primary px-3 mt-3">Schedule My Free Strategy Session</a></Link>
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
