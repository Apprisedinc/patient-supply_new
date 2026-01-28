import React, { Component } from 'react';
import { Container, Row, Col } from "reactstrap";
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';
class FeatureDescription extends Component {
    render() {
        return (
            <React.Fragment><ParallaxProvider>
            <Container className="pb-5 mb-md-5 mt-100 mt-60">
                <Row className="align-items-center">
                    <Col lg="6">
                        <div className="saas-feature-shape-left position-relative">
                            <Parallax x={["0px", "-80px"]} y={["0px", "-80px"]}>
                            <img src={this.props.image1} className="img-fluid mx-auto d-block rounded shadow" alt=""/>
                            </Parallax>
                        </div>
                    </Col>

                    <Col lg="6" className="mt-4 pt-2 mt-lg-0 pt-lg-0">
                        <div className="section-title ml-lg-4">
                            <h1 className="title mb-3">Grow your business with targeted Facebook ads</h1>
                            <p className="para-desc text-muted">
Our paid Facebook ad management service helps you reach new audiences and re-engage existing customers by using Facebook's advanced targeting technology. Our team will use all available data to create custom Facebook audiences based on their location, age, gender, interests, profession, income level, and more, making sure they target the best audience and drive you the best results over time. We can also reach people similar to your existing customers by creating lookalike audiences, or use retargeting ads to reach people who have already visited your website.</p>
                             <Row>
                                 {
                                     this.props.advantages.map((facility, key) =>
                                         <Col xs="12" key={key}>
                                             <div className="pb-0 pt-4">
                                                 <h2><i className={"mdi "+ facility.icon + " float-left mr-3 mt-3 text-primary"}></i></h2>
                                                 <div className="overflow-hidden d-block">
                                                     <h5> {facility.title} </h5>
                                                     <p className="text-muted mb-0">{facility.desc}</p>
                                                 </div>
                                             </div>
                                         </Col>
                                     )
                                 }

                                 <Col xs="12" className="pt-4">
                                     <a href="#" onClick={this.props.action} className="btn btn-outline-primary">Get a Quote <i className="mdi mdi-chevron-right"></i></a>
                                 </Col>
                             </Row>

                        </div>
                    </Col>
                </Row>
            </Container>
            <Container className="mt-100 mt-60">
                <Row className="align-items-center">
                    <Col lg={{size :6, order :1}} xs={{order:2}}  className="mt-4 pt-2 mt-lg-0 pt-lg-0">
                        <div className="section-title mr-lg-4">
                            <h1 className="title mb-3"> Grow your business with targeted Instagram ads </h1>
                            <p className="para-desc text-muted">Having more than 1 Billion monthly active users, Instagram provides a vast amount of potential customers for your business. Instagram ads help reach those people in a cost-effective, targetable way, allowing you to send directed highly-specific messages and share content that will be valuable and engaging. Instagram is especially valuable for business that use images or videos to promote their products or services. 3 out of 4 Instagram users take actions on ads on their news feed and more than 33% of users have used the platform to make a purchase. If you want to start taking advantage of these opportunities by creating a powerful Instagram ads campaign, our team of Instagram marketing experts offers you the best service for your budget.</p>

                            <Row>
                                {
                                    this.props.advantages2.map((facility, key) =>
                                        <Col xs="12" key={key}>
                                            <div className="pb-0 pt-4">
                                                <h2><i className={"mdi "+ facility.icon + " float-left mr-3 mt-3 text-primary"}></i></h2>
                                                <div className="overflow-hidden d-block">
                                                    <h5> {facility.title} </h5>
                                                    <p className="text-muted mb-0">{facility.desc}</p>
                                                </div>
                                            </div>
                                        </Col>
                                    )
                                }

                                <Col xs="12" className="pt-4">
                                    <a href="#" onClick={this.props.action} className="btn btn-outline-primary">Get a Quote <i className="mdi mdi-chevron-right"></i></a>
                                </Col>
                            </Row>
                        </div>
                    </Col>

                    <Col lg={{size:6, order:2}} xs={{order:1}}>
                        <div className="saas-feature-shape-right position-relative">
                            <Parallax x={["-50px", "50px"]}>
                            <img src={this.props.image1} className="img-fluid mx-auto d-block rounded shadow" alt=""/>
                            </Parallax>

                        </div>
                    </Col>
                </Row>
            </Container></ParallaxProvider>
            </React.Fragment>
        );
    }
}

export default FeatureDescription;
