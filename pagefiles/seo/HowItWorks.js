// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Link from 'next/link';

//Import Components
import SectionTitleLeft from "../../components/Shared/section-title-left";

//import images
import hosting1 from '../../images/hosting/1.png';
import hosting2 from '../../images/hosting/2.png';
import dealHend from '../../images/hosting/deal-hend.png';

class HowItWorks extends Component {

    constructor(props) {
        super(props);
        this.state = {
            features1 : [
                { title : "Digital Marketing Solutions for Tomorrow" },
                { title : "Our Talented & Experienced Marketing Agency" },
                { title : "Create your own skin to match your brand" },
            ],
            features2 : [
                { title : "Digital Marketing Solutions for Tomorrow" },
                { title : "Our Talented & Experienced Marketing Agency" },
                { title : "Create your own skin to match your brand" },
            ],
            features3 : [
                { title : "Digital Marketing Solutions for Tomorrow" },
                { title : "Our Talented & Experienced Marketing Agency" },
                { title : "Create your own skin to match your brand" },
            ],
        }
    }

    render() {
        return (
            <React.Fragment>
                <section className="section pt-0 bg-light">
                    <Container>
                        <Row className="align-items-center">
                            <Col lg={5} md={6}>
                                <img src={hosting1} className="img-fluid" alt="" />
                            </Col>

                            <Col lg={7} md={6} className=" pt-2 pt-sm-0">
                                <div className="section-title ml-lg-5">
                                <SectionTitleLeft
                                    title = "All-In-One Solutions. Delivered to your business."
                                    desc = "We only work with top companies and businesses that have the right qualities to be included in our clients' list. That's because we are an elite marketing agency, experienced in helping the best companies with their digital marketing campaign."
                                    features = {this.state.features1}
                                    class = "mdi-18px h5 mr-2"
                                />
                                    <a href="#"  onClick={this.props.action} className="btn btn-primary mt-3">Get Started <i className="mdi mdi-chevron-right"></i></a>
                                </div>
                            </Col>
                        </Row>
                    </Container>

                </section>
                <div className="position-relative">
                    <div className="shape overflow-hidden text-white">
                        <svg viewBox="0 0 2880 250" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M720 125L2160 0H2880V250H0V125H720Z" fill="currentColor"></path>
                        </svg>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}

export default HowItWorks;
