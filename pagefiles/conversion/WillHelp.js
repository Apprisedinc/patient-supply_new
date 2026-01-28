import React, { Component } from 'react';
import { Row, Col, Container } from "reactstrap";

//Import Images
import help1 from "../../images/conversion/help-1.svg";
import help2 from "../../images/conversion/help-2.svg";
import help3 from "../../images/conversion/help-3.svg";

import dots from '../../images/conversion/help-dots.png';

//Import Components
import SectionTitle from "../../components/Shared/section-title";
import Feature from "../../components/Shared/Feature";

class Features extends Component {
    state = {
        features : [
            { id : 1, imgUrl : help1, title : "Get More Visitors", description : "Tired of being run off your feet in summer and then struggling in winter?" },
            { id : 2, imgUrl : help2, title : "Get More Leads", description : "Need more leads but just don’t know how to get enough when you need them?" },
            { id : 3, imgUrl : help3, title : "Get More Clients", description : "Tired of getting calls for people who want to pay the lowest possible price for a premium service?" },
        ]
    }



    render() {
        return (
            <React.Fragment>
            <section className="section " id="help">
            <Container>
                {/* section title */}
                <Row className="align-items-center">
                  <Col xs="12" lg={{size: 8, offset: 1}} className=" mb-2 mb-lg-3" >
                    <p className="h1 mb-2  ">A Conversion Built Website<br/> Will Help You…</p>
                  </Col>
                  <Col lg={{size: 12, offset: 0}} xs={{size: 12}} className="our-features-box">
                      <img src={dots} className=" mover help-dots" alt="" />
                      <div class="circles circle-1"></div>

                      <div className="our-features">
                        {/* feature box */}
                        <Row>
                            {this.state.features.map((feat, i) => {
                                return  <Col md="4" xs="12" key={i} name="featurebox">
                                <div className={this.props.isCenter ? "features text-center" : "features mt-5" } >
                                    <div className="image position-relative d-inline-block">
                                        <img src={feat.imgUrl} className="avatar avatar-small" alt="" />
                                    </div>
                                    <div className="content mt-4">
                                        <h4 className="title-2">{feat.title}</h4>
                                        <p className="text-muted mb-0">{feat.description}</p>
                                    </div>
                                </div>
                            </Col>
                            })
                            }
                        </Row>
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
