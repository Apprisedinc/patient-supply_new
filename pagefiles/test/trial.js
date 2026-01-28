import React, { Component } from 'react';
import { Container, Row, Col, Badge, Modal, ModalHeader, ModalBody, Form, FormGroup, Input, Button, Label } from "reactstrap";

class Trial extends Component {
  constructor(props) {
      super(props);
  }


    render() {
        return (
            <React.Fragment>
                    <div className=" bg-primary p-lg-5 p-4">
                      <Container>
                        <Row className="align-items-center">
                            <Col md="8">
                                <div className="section-title text-md-left text-center">
                                  <h4 className="title mb-3 text-white title-dark">Start Working With Apprised</h4>
                                  <p className="text-white mb-0">Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs. </p>
                                </div>
                            </Col>

                            <Col md="4" className="mt-4 mt-sm-0">
                                <div className="text-md-right text-center">
                                    <a href="#" onClick={this.props.action} className="btn btn-light mr-md-2">Submit Form</a>
                                    <a href="/packages"  className="btn btn-dark">See Packages</a>
                                </div>
                            </Col>
                        </Row>
                        </Container>

                    </div>
            </React.Fragment>
        );
    }
}

export default Trial;
