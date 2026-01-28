import React, { Component } from 'react';
import { Row, Col } from "reactstrap";

class SectionTitle extends Component {
    render() {
        return (
            <React.Fragment>
                    <Row className={this.props.isLeft ? "" : "justify-content-center"}>
                        <Col xs="12" className={this.props.isLeft ? "" : "text-center" }>
                            <div className="section-title mb-4 pb-2" name="maintitle">
                                <p className="h4 title mb-4" name="sectiontitle"> {this.props.title} </p>
                                <p className={this.props.isWhite ? "text-white para-desc mx-auto mb-0" : (this.props.isLeft ? "text-muted para-desc mb-0" : "text-muted para-desc mx-auto mb-0")} name="sectiondesc">{this.props.desc} </p>
                            </div>
                        </Col>
                    </Row>
            </React.Fragment>
        );
    }
}

export default SectionTitle;
