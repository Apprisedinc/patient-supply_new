import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from "reactstrap";

//Import Images
import seo from "../../images/illustrator/SEO_SVG.svg";
import traffic from "../../images/seo/5ktraffic.jpg";

class Process extends Component {
    state = {
        processes : [
            { title : "Advanced Keyword Research" },
            { title : "Proprietary Backlinking" },
            { title : "On & Off-Page SEO" },
        ]
    }
    render() {
        return (
            <React.Fragment>
            <Container className="mt-100 mt-60">
                <Row className="align-items-center">
                    <Col lg={{size :5, order :1}} xs={{order:2}}  className="mt-4 pt-2 mt-lg-0 pt-lg-0">
                        <div className="section-title mr-lg-4">
                            <p className="h1 title mb-3"> Case Study: From 0 to 5k+ Visitors </p>
                            <p className="para-desc text-muted">In this example: we grew a business from 0 visitors to 5k organic traffic a month. We do so by using our proprietary strategies to allow us to rank even the most competitive keywords in a shorter period of time.</p>
                            <Row>
                                <Col xs="12" className="pt-4">
                                </Col>
                            </Row>
                        </div>
                    </Col>

                    <Col lg={{size:7, order:2}} xs={{order:1}}>
                        <div className=" position-relative">
                            <img src={traffic} className="img-fluid mx-auto d-block rounded shadow" alt=""/>
                        </div>
                    </Col>
                </Row>
            </Container>
                <Container className="mt-100 mt-60">
                    <Row className="align-items-center">
                        <Col lg="5" md="6">
                            <img src={seo} data-aos="fade-up" data-aos-duration="1800" className="img-fluid" alt=""/>
                        </Col>

                        <Col lg="7" md="6" className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                            <div className="section-title ml-lg-5">
                                <h4 className="title mb-4" data-aos="fade-up" data-aos-duration="1000">Data-Driven Results.</h4>
                                <p className="text-muted" data-aos="fade-up" data-aos-duration="1400">We don't believe in anything that can't be tracked or measured, that's why our team sets you up with custom weekly/monthly reports that are automatically sent to you.</p>
                                <ul className="list-unstyled feature-list mb-0 text-muted" data-aos="fade-up" data-aos-duration="1800">
                                    {
                                        this.state.processes.map((process, key) =>
                                            <li key={key}><i className="mdi mdi-checkbox-marked-circle text-success h4 mr-2"></i>{process.title}</li>
                                        )
                                    }
                                </ul>
                                <a href="#"  onClick={this.props.action} className="btn btn-primary mt-3">Get Started <i className="mdi mdi-chevron-right"></i></a>

                            </div>
                        </Col>
                    </Row>
                </Container>
            </React.Fragment>
        );
    }
}

export default Process;
