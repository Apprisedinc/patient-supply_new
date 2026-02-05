import React, { Component } from 'react';
import { Container, Row, Col } from "reactstrap";

//Import Images
import img from "../../images/saas/classic01.png"

class Section extends Component {
    render() {
        return (
            <React.Fragment>
                <section className="bg-half-170 d-table w-100 overflow-hidden" id="home">
                    <Container>
                        <Row className="align-items-center pt-5">
                            <Col lg="7" md="6">
                                <div className="title-heading">
                                    <h1 className="heading mb-3">Social Media for<br/> Dental Practices</h1>
                                    <p className="para-desc text-muted">Turn local Facebook and Instagram users into new patients with highly customized social advertising campaigns for dental practices.</p>
                                    <div className="mt-4 pt-2">
                                        <a href="#" onClick={this.props.action} className="btn btn-primary">Get a Quote</a>
                                    </div>
                                </div>
                            </Col>

                            <Col lg="5" md="6" className="mt-4 pt-2 mt-sm-0 pt-sm-0">
                                <div className="classic-saas-image position-relative">
                                    <div className="bg-saas-shape position-relative">
                                        <img src={img} className="mx-auto d-block" alt=""/>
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

export default Section;
