import React, { Component } from 'react';
import { Row, Col } from "reactstrap";

//Import Images
import img1 from "../../images/client/logo1.png";
import img2 from "../../images/client/freshwallpaint.png";
import img3 from "../../images/client/sslogo.png";
import img4 from "../../images/client/MDXlogo.png";
import img5 from "../../images/client/fraterni.png";
import img6 from "../../images/client/skins.png";

class Partners extends Component {
    render() {
        return (
            <React.Fragment>
                        <Row className="justify-content-center" id="partners">
                            <Col id="partner1" lg="2" md="2" xs="6" className="text-center">
                                <img src={img1} className="avatar avatar-logo" alt=""/>
                            </Col>

                            <Col id="partner2" lg="2" md="2" xs="6" className="text-center">
                                <img src={img2} className="avatar avatar-logo" alt=""/>
                            </Col>

                            <Col id="partner3" lg="2" md="2" xs="6" className="text-center  mt-4 mt-sm-0">
                                <img src={img3} className="avatar avatar-logo" alt=""/>
                            </Col>

                            <Col id="partner4" lg="2" md="2" xs="6" className="text-center  mt-4 mt-sm-0">
                                <img src={img4} className="avatar avatar-logo" alt=""/>
                            </Col>

                            <Col id="partner5" lg="2" md="2" xs="6" className="text-center  mt-4 mt-sm-0">
                                <img src={img5} className="avatar avatar-logo" alt=""/>
                            </Col>

                            <Col id="partner6" lg="2" md="2" xs="6" className="text-center  mt-4 mt-sm-0">
                                <img src={img6} className="avatar avatar-logo" alt=""/>
                            </Col>
                        </Row>
            </React.Fragment>
        );
    }
}

export default Partners;
