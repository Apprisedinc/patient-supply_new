// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Link from 'next/link';


//Import Components
import SectionTitle from "../../components/Shared/section-title";
import KeyFeatureBox from "../../components/Shared/key-feature-box";

class KeyFeature extends Component {

    constructor(props) {
        super(props);
        this.state = {
            keyfeatures : [
                { icon : "mdi-responsive", title : "3-7 posts per week" },
                { icon : "mdi-internet-explorer", title : "Account Manager" },
                { icon : "mdi-cryengine", title : "Content Review Process" },
                { icon : "mdi-settings-outline", title : "Premium Custom Content" },
                { icon : "mdi-facebook", title : "Facebook" },
                { icon : "mdi-instagram", title : "Instagram" },
                { icon : "mdi-twitter", title : "Twitter" },
                { icon : "mdi-pinterest", title : "Pinterest" },
                { icon : "mdi-linkedin", title : "Linkedin" },
            ]
        }
    }

    render() {
        return (
            <React.Fragment>
                <section className="section" id="pricing">
                    <Container>
                        {/* section title */}
                        <SectionTitle title="Only 197$/month" desc="Get the full range of social media content creation services with the best price. Start working with us and get a huge boost to your company profile on all social platforms." />

                        <Row>
                            <KeyFeatureBox keyfeatures={this.state.keyfeatures} />
                        </Row>

                        <Row className="justify-content-center">
                            <Col xs="12" className="text-center mt-4 pt-2">
                            <a href="#" onClick={this.props.action} className="btn btn-primary">Start Free Trial <i className="mdi mdi-chevron-right"></i></a>
                            </Col>
                        </Row>
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default KeyFeature;
