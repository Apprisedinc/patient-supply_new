import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';
//Import components

import portfolio from '../../images/work/bg-portfolio.jpg';

class Section extends Component {
    render() {
        return (
            <React.Fragment>

            <section className="border-bottom d-table w-100 main-projects " id="projects">
                    <div className="circles">
                      <div className="circle-1">
                      </div>
                      <div className="circle-2">
                      </div>
                      <div className="circle-3">
                      </div>
                    </div>
                    <div className="home-center">
                        <div className="home-desc-center">
                            <Container>
                                <Row className="align-items-center">
                                <Col lg="12" md="12" >
                                    <div className="title-heading text-center">
                                        <p className="h1">A Few of Our <span className="text-primary">Recent</span> Projects</p>
                                        <p className="mb-5 pb-4 text-center">A short list of successes selected from our large client base:</p>
                                    </div>
                                </Col>
                                </Row>
                            </Container>
                        </div>
                    </div>
                </section>
                <div className="position-relative">
                    <div className=" shape text-light">
                        <svg width="2099" height="130" viewBox="0 0 2099 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 129.778C1006.5 -161 2099 129.778 2099 129.778H0Z" fill="white"/>
                        </svg>
                </div>
              </div>
            </React.Fragment>
        );
    }
}

export default Section;
