import React, { Component } from 'react';
import { Container, Row, Col } from "reactstrap";

//Import Components
import SectionTitleLeft from "../../components/Shared/section-title-left";

// import images
import img2 from '../../images/smm/posts-1.png';
import img3 from '../../images/smm/posts-2.png';
import img4 from '../../images/app/classic04.png';

class WhatWeDo extends Component {
    state = {
        features1 : [
            { title : "Keep a consistent, professional brand image" },
            { title : "Gain greater brand visibility and awareness" },
            { title : "Increase consumer engagement and conversions" },
            { title : "Publish valuable content regularly" },
            { title : "Maximise your ROI" },
            { title : "Increase the frequency and quantity of your posts" },
            { title : "Review progress and success via monthly reports" },
        ],
    }
    render() {
        return (
            <React.Fragment>
            <section className="section">
                <Container className="">
                    <Row className="align-items-center">
                        <Col lg="6" md="6">
                            <div className="app-feature-shape-left position-relative">
                                <div className="text-center text-md-left">
                                    <img src={img2} className="img-fluid" alt=""/>
                                </div>
                            </div>
                        </Col>

                        <Col lg="6" md="6" className="mt-5 mt-sm-0">
                            <div className="section-title">
                                <h1 className="title mb-3">Stand Out on Social Media and Create Brand Power. </h1>
                                <p className="para-desc text-muted">The key to creating engaging social media content is a mix of creativity and data. Our content team analyzes the relevant data about your brand and audience and uses it to find the best social content approaches that will work for you. We use that information to can craft a comprehensive plan to create and manage your social media content to ensure your audiences see the right content, on the right channel, and at the right time.</p>
                                <div className="mt-4">
                                <a href="#" onClick={this.props.action} className="btn btn-primary">Get a Quote <i className="mdi mdi-chevron-right"></i></a>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>

                <Container className="mt-100 mt-60">
                    <Row className="align-items-center">
                        <Col lg="6" md={{size:7, order:1}} xs={{order:2}} className="mt-5 mt-sm-0">
                            <div className="section-title">
                                <SectionTitleLeft
                                    desc = "Creating a brand message that resonates with your target audience requires creative skill and modern tools. Our professional team of designers and copywriters applies strategic thinking and advanced digital marketing techniques to develop an efficient social media content strategy."
                                    features = {this.state.features1}
                                    class = "mdi-18px h5 mr-2"
                                >
                               <h1 className="title mb-3">Advantages of Our Social Media Content Services</h1>
                                </SectionTitleLeft>
                                <div className="mt-4">
                                <a href="#" onClick={this.props.action} className="btn btn-primary">Get a Quote <i className="mdi mdi-chevron-right"></i></a>
                                </div>
                            </div>
                        </Col>

                        <Col lg="6" md={{size:5, order:2}} xs={{order:1}}>
                            <div className="app-feature-shape-right position-relative">
                                <div className="text-center text-md-right">
                                    <img src={img3} className="img-fluid" alt=""/>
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

export default WhatWeDo;
