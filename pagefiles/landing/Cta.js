import React, { Component } from 'react';
import { Container, Row, Col, Badge, Modal, ModalHeader, ModalBody, Form, FormGroup, Input, Button, Label } from "reactstrap";
import Link from 'next/link';

import people from '../../images/landing/people-section.png';

class Trial extends Component {
  constructor(props) {
      super(props);
  }


    render() {
        return (
            <React.Fragment>
              <section className="">
              <div className="  p-lg-5 p-4">
                <Container className="">

                  <Row className="justify-content-center align-items-center">
                      <Col md="8">
                          <div className="section-title text-md-left text-center">
                            <h4 className="title mb-3 text-center title-dark">Get everything you need to manage and grow your business.</h4>
                            <div className="d-block mx-auto text-center mb-4 "><a className="btn btn-primary  " onClick={this.props.action}>Plans & Pricing</a></div>
                            <p className="text-muted mb-0 text-center">Plus, explore free account tools. No credit card required.</p>
                          </div>
                      </Col>
                    </Row>
                    </Container>
                </div>
                <img src={people} className='img-fluid'/>

                <div className=" bg-primary p-lg-5 p-4">
                  <Container className="">

                    <Row className="align-items-center">
                        <Col md="8">
                            <div className="section-title text-md-left text-center">
                              <h4 className="title mb-3 text-white title-dark">Start Working with Apprised Marketing.</h4>
                              <p className="text-white mb-0">Call us or write us to get a quote or more information about our services. Our team will answer you as soon as possible.</p>
                            </div>
                        </Col>

                        <Col md="4" className="mt-4 mt-sm-0">
                            <div className="text-md-right text-center">
                                <Link href="/book"><a className="btn btn-outline-light ">Book Consultation</a></Link>
                            </div>
                        </Col>
                    </Row>
                    </Container>

                </div>
                </section>
            </React.Fragment>
        );
    }
}

export default Trial;
