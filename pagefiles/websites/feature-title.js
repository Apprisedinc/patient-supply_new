import React, { Component } from 'react';
import { Row, Col } from "reactstrap";

class FeatureTitle extends Component {
    render() {
        return (
            <React.Fragment>
                    <Row className="justify-content-center">
                        <Col xs="12" className="text-center">
                            <div className="section-title mb-4 pb-2">
                                <span className={"badge badge-" + this.props.badgeColor + " rounded mb-2"}>{this.props.maintitle}</span>
                                <p className="h4 title mb-4">{this.props.title}</p>
                                <p className="text-muted para-desc mx-auto mb-0">{this.props.desc}</p>
                            </div>
                        </Col>
                    </Row>
            </React.Fragment>
        );
    }
}

export default FeatureTitle;
