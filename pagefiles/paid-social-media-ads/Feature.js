// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';

//Import Components
import SectionTitle from "../../components/Shared/section-title";
import FeatureBox from "./feature-box";

//import images
import featureImg from '../../images/Social-ads/facebook-ad-analytics.gif';

class Feature extends Component {

    constructor(props) {
        super(props);
        this.state = {
            features : [
                { icon : "mdi-monitor-cellphone-star", title : "Account Managers", desc : "Work with a dedicated account manager to have direct access to a Facebook & Instagram expert." },
                { icon : "mdi-responsive", title : "Graphic Designers", desc : "Our team of talented graphic designers is here to make your ads stunning with videos, GIFS & more." },
                { icon : "mdi-cards-heart", title : "Copywriters", desc : "Answer your customer's questions with engaging and hand created ad copy. We deliver messages that allign with your brand values." },
                { icon : "mdi-box", title : "Capture More Leads & Convert", desc : "Get ahead of your competitors on all ad channels in front of your ideal audience to generate sales" },
            ]
        }
    }







    componentDidMount(){
        var sectionTitles=document.getElementsByName("maintitle");
        sectionTitles[0].classList.remove("mb-4");
        sectionTitles[0].classList.remove("pb-2");
        sectionTitles[0].classList.add("mb-60");
    }
    render() {
        return (
            <React.Fragment>
                <section className="section bg-light">
                    <Container>
                        {/* section title */}
                        <SectionTitle title="Get The Best Results From Your Facebook and Instagram Marketing" desc="The average person has five social media accounts and spends two hours on them every day, which creates opportunities  for businesses to attract new followers and customers. With billions of active monthly users Facebook and Instagram are the best places to start growing your business and our team is ready to help. We design all the ads and graphics, set up your campaign, install the tracking codes and use analytics to do ongoing optimisation." />

                        <Row className="justify-content-center align-items-center">
                            <Col lg="8" md="8">
                                <Row>
                                    <FeatureBox features={this.state.features} />
                                </Row>
                            </Col>
                            <Col lg="4" md="4" xs="12" className="pt-2 pt-sm-0 text-center text-md-right">
                                <img src={featureImg} className="img-fluid" alt="" />
                            </Col>
                        </Row>
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Feature;
