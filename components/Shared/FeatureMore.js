// React Basic and Bootstrap
import React, { Component } from 'react';
import Link from 'next/link';
import { Row, Col } from 'reactstrap';

class FeatureMore extends Component {

    constructor(props) {
        super(props);
        this.state = {
        }
    }

    render() {
        return (
            <React.Fragment>
                        <Row>
                            {this.props.featureArray.map((feat, i) => {
                                return  <Col lg="4" md="6" xs="12" className="mt-4 pt-2" key={i} name="featurebox">
                                <div className="course-feature text-center position-relative d-block overflow-hidden bg-white rounded p-4 pt-5 pb-5" style={{margin: "0"}}>
                                    <div className="icon">
                                        <img src={feat.imgUrl} className="avatar avatar-small" alt="" />
                                    </div>
                                    {feat.h3?<h3 className="h4 mt-3"><a href={feat.link || "#"} className="title text-dark">{feat.title}</a></h3>:<p className="h4 mt-3"><a href={feat.link || "#"} className="title text-dark">{feat.title}</a></p>}
                                    <p className="text-muted">{feat.description}</p>
                                    <a href={feat.link || "#"}><a onClick={feat.action} className={feat.buttonColor ? "btn "+feat.buttonColor+" read-more" : "btn btn-primary read-more"}>{feat.buttonText || "See Details"} <i className="mdi mdi-chevron-right"></i></a></a>
                                    <img src={feat.imgUrl} className="full-img" height="300" alt=""/>
                                </div>
                            </Col>
                            })
                            }
                        </Row>
            </React.Fragment>
        );
    }
}

export default FeatureMore;
