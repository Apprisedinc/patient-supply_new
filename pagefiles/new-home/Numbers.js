// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Link from 'next/link';

//Import Components
import SectionTitle from "../../components/Shared/section-title";
import Feature from "../../components/Shared/Feature";
import SectionTitleLeft from "../../components/Shared/section-title-left";
import KeyFeatureBox from "../../components/Shared/key-feature-box-blue";
import Counter2 from "../../components/Shared/counter3";

// Modal Video
import ModalVideo from 'react-modal-video';

// import images
import pen from '../../images/icon/pen.svg';
import video from '../../images/icon/video.svg';
import intellectual from '../../images/icon/intellectual.svg';
import about from '../../images/big-logo.png';

import projects from '../../images/new-homepage/projects.svg';
import awards from '../../images/new-homepage/awards.svg';
import adSpend from '../../images/new-homepage/ad-spend.svg';
import impressions from '../../images/new-homepage/impressions.svg';

class Features extends Component {
    constructor(props) {
        super(props);
        this.state = {
            keyfeatures : [
                { icon : "mdi-responsive", title : "Custom-built websites" },
                { icon : "mdi-wordpress", title : "Template websites" },
                { icon : "mdi-laptop", title : "SEO Professionals" },
                { icon : "mdi-instagram", title : "Social Media Management" },
                { icon : "mdi-account-clock", title : "24/7 Account Management" },
                { icon : "mdi-google", title : "Google Ads Certified" },
                { icon : "mdi-facebook", title : "Facebook Certified" },
                { icon : "mdi-brush", title : "Graphic Design" },
                { icon : "mdi-google", title : "Google Analytics Certified" },
            ],
            counters : [
                { title : "Customers", image : projects, start : 0, value : 350, postfix : "+" },
                { title : "Marketing Awards", image : awards, start : 0, value : 11, postfix : "+" },
                { title : "Ad Spend Managed", image : adSpend, start : 0, value : 1.3, postfix : "M+", prefix : "m$" },

                { title : "Impressions", image : impressions, start : 0, value : 100, postfix : "M+" },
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
            <section className="section apprised-marketing-in-numbers  text-white">

            <Container className="">
                <Row className="justify-content-center align-items-center">
                    <Col lg="4" className="">
                        <div className="section-title  pb-2">
                            <p className="h3  mb-4 text-uppercase">Our Accomplishments</p>
                            <p className="para-desc mx-auto mb-0">We are a data driven company. So here's our data.</p>
                        </div>
                    </Col>
                    <Col lg="8" className="px-0" >
                        <Row id="counter">
                        <Counter2 counters={this.state.counters} />
                        </Row>
                    </Col>

                </Row>
            </Container>
            <Container className=" mt-5 text-body">
                <Row>
                    {/* keyfeatures */}
                    <KeyFeatureBox keyfeatures={this.state.keyfeatures} />
                </Row>
            </Container>

        </section>
            </React.Fragment>
        );
    }
}

export default Features;
