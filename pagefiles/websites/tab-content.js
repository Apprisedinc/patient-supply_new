import React, { Component } from 'react';
import { Row, Col } from "reactstrap";
class TabContents extends Component {
    render() {
        return (
            <React.Fragment>
                                    <Row className="align-items-center">
                                        <Col md="6">
                                            <img src={this.props.img}  className="img-fluid mx-auto d-block shadow rounded" alt=""/>
                                        </Col>

                                        <Col md="6" className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                                            <div className="section-title ml-md-4">
                                                <p className="h4 title mb-4" >{this.props.title}</p>
                                                <p className="text-muted" >{this.props.desc}</p>
                                                <div className="mt-4">
                                                </div>
                                                <a href="#" onClick={this.props.action} className="btn btn-primary">Get Started <i className="mdi mdi-chevron-right"></i></a>

                                            </div>
                                        </Col>
                                    </Row>
            </React.Fragment>
        );
    }
}

export default TabContents;
