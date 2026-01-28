import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col, Badge, Modal, ModalHeader, ModalBody, Form, FormGroup, Input, Button, Label } from "reactstrap";

class Trial extends Component {
  constructor(props) {
      super(props);
  }


    render() {
        return (
            <React.Fragment>
                <Container className="">
                    <div className="rounded bg-primary p-lg-5 p-4">
                        <Row className="align-items-center">
                            <Col md="8">
                                <div className="section-title text-md-left text-center">
                                    <h4 className="title mb-3 text-white title-dark">Start your free 1 week trial today</h4>
                                    <p className="text-white mb-0">We know that SMM is very important for your business, that’s why we offer 1 week of free trial for all new customers, so that you can see what you'll be paying for.</p>
                                </div>
                            </Col>

                            <Col md="4" className="mt-4 mt-sm-0">
                                <div className="text-md-right text-center">
                                    <a to="#" onClick={this.props.action} className="btn btn-light">Get Started</a>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </Container>
            </React.Fragment>
        );
    }
}

export default Trial;
