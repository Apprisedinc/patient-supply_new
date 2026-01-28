import React, { Component } from 'react';
import { Container, Row, Col } from "reactstrap";

import CountUp from 'react-countup';


class CTA extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isOpen: false
        }
        this.openModal = this.openModal.bind(this);
    }
    openModal() {
        this.setState({ isOpen: true })
    }
    render() {
        return (
            <React.Fragment>
                <Container className="pt-md-4  ">
                    <Row className="justify-content-center" id="counter">
                        <Col xs="12" className="text-center">
                            <div className="section-title">
                                <p className="h1 mb-4 text-uppercase"  >Our Approach is <span className="text-primary"><span className="counter-value"><CountUp end={100} delay={1} />%</span></span> Custom</p>
                                <p className="text-muted para-desc mx-auto mb-0" >Our strategy team creates each campaign based on your requirements. Nothing we do is mediocre and all we design is created to accomplish your business objectives. <a href="" onClick={this.props.action} className="text-primary">Get started today.</a></p>
                                <p className="h4 mt-5" >We have a <span className="text-primary">US-based team</span> who are masters of:</p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </React.Fragment>
        );
    }
}

export default CTA;
