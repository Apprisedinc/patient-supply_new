import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col, Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap';
import classnames from 'classnames';


//Import Components
import SectionTitle from "../../components/Shared/section-title";
import Pricing from "../../components/Shared/pricing-box4";

class Price extends Component {
    constructor(props) {
        super(props);
        this.state = {
            pricing : [
                { id : 1, title : "Standard", md: "12", lg:"12", price : 197, duration : "mo", buttonText: "Buy Now", btnLink: "#",
                    features : [
                        {title : "Posts:", subtitle: "3-5 per week"},
                        {title : "Account Manager:", subtitle: "Yes"},
                        {title : "Content Review Process:", subtitle: "Yes"},
                        {title : "Premium Custom Content:", subtitle: "Yes"},
                        {title : "Facebook:", subtitle: "Yes"},
                        {title : "Instagram:", subtitle: "Yes"},
                        {title : "Twitter:", subtitle: "Yes"},
                        {title : "Pinterest:", subtitle: "Yes"},
                        {title : "Linkedin:", subtitle: "Yes"},
                    ]
                },
            ],
            activeTab: '1',

        }
    }

    render() {
        return (
            <React.Fragment>
                <section className="section" id="pricing">
                    <Container >
                        {/* section title */}
                        <SectionTitle title="Social Media Content Creation Pricing" desc="We offer a full social media content creation packages, which we can customize to fit your business needs. Start working with us and get a huge boost to your company profile on all social platforms." />
                        <Row className="align-items-center">
                            <Col xs="6" md={{size :6, offset :3}}  className="">
                                        <Row>
                                            {/* pricing */}
                                            <Pricing action={this.props.action} pricings={this.state.pricing} />
                                        </Row>
                            </Col>
                        </Row>
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Price;
