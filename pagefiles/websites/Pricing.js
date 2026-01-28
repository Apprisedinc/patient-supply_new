import React, { Component } from 'react';
import { Container, Row, Col, Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap';
import classnames from 'classnames';


//Import Components
import SectionTitle from "../../components/Shared/section-title";
import Pricing from "../../components/Shared/pricing-box4";

class Price extends Component {
    constructor(props) {
        super(props);
        this.state = {
            pricing1 : [
                { id : 1, title : "Level I Custom Website", md:"3", lg:"3", isActive: true, price : "1,497+", duration : "", buttonText: "Buy Now", btnLink: "#",
                    features : [
                        {title : "Pages:", subtitle: "1-10"},
                        {title : "Custom Design:", subtitle: "Yes"},
                        {title : "Mobile Friendly:", subtitle: "Yes"},
                        {title : "SSL Secured:", subtitle: "Yes"},
                        {title : "Speed Optimization:", subtitle: "Yes"},
                        {title : "Analytics:", subtitle: "Yes"},
                        {title : "Ongoing Updates:", subtitle: "Yes"},
                        {title : "Simple responsive design with custom colors, look and feel", subtitle: "Yes"},
                        {title : "HTML5 & Twitter Bootstrap:", subtitle: "Yes"},
                        {title : "One email contact form:", subtitle: "Yes"},
                    ]
                },
                { id : 2, title : "Level II Custom Website", md:"3", lg:"3", isActive: true, price : "3,497+", duration : "", buttonText: "Buy Now", btnLink: "#",
                    features : [
                        {title : "All features of Level I website", subtitle: "Yes"},
                        {title : "Pages:", subtitle: "1-25"},
                        {title : "Custom Design:", subtitle: "Yes"},
                        {title : "HTML5 video background:", subtitle: "Yes"},
                        {title : "Up to 3 additional uniquely designed pages (like the homepage)", subtitle: "Yes"},
                        {title : "Integration of a custom designed events calendar and/or jobs board", subtitle: "Yes"},
                        {title : "Advanced scroll-triggered animations", subtitle: "Yes"},
                        {title : "Advanced sticky navigation that reshapes on scroll", subtitle: "Yes"},
                        {title : "Automated season-based design shifts", subtitle: "Yes"},
                        {title : "Pop-up promotions", subtitle: "Yes"},
                        {title : "Images, content, & product pricing should be supplied in an organized fashion", subtitle: "Yes"},
                    ]
                },
                { id : 3, title : "Level III Custom Website", md:"3", lg:"3", isActive: true, price : "4,997+", duration : "", buttonText: "Buy Now", btnLink: "#",
                    features : [
                        {title : "All features of Level II website", subtitle: "Yes"},
                        {title : "Pages:", subtitle: "1-35"},
                        {title : "Custom Design:", subtitle: "Yes"},
                        {title : "HTML5 video background:", subtitle: "Yes"},
                        {title : "Up to 3 additional uniquely designed pages (like the homepage)", subtitle: "Yes"},
                        {title : "Integration of a custom designed events calendar and/or jobs board", subtitle: "Yes"},
                        {title : "Advanced scroll-triggered animations", subtitle: "Yes"},
                        {title : "Advanced sticky navigation that reshapes on scroll", subtitle: "Yes"},
                        {title : "Automated season-based design shifts", subtitle: "Yes"},
                        {title : "Pop-up promotions", subtitle: "Yes"},
                        {title : "Images, content, & product pricing should be supplied in an organized fashion", subtitle: "Yes"},
                    ]
                },
                { id : 3, title : "Level IV Custom Website", md:"3", lg:"3", isActive: true, price : "12,497+", duration : "", buttonText: "Buy Now", btnLink: "#",
                    features : [
                        {title : "All features of Level III website", subtitle: "Yes"},
                        {title : "Pages:", subtitle: "1-45"},
                        {title : "Custom Design:", subtitle: "Yes"},
                        {title : "HTML5 video background:", subtitle: "Yes"},
                        {title : "Up to 3 additional uniquely designed pages (like the homepage)", subtitle: "Yes"},
                        {title : "Integration of a custom designed events calendar and/or jobs board", subtitle: "Yes"},
                        {title : "Advanced scroll-triggered animations", subtitle: "Yes"},
                        {title : "Advanced sticky navigation that reshapes on scroll", subtitle: "Yes"},
                        {title : "Automated season-based design shifts", subtitle: "Yes"},
                        {title : "Pop-up promotions", subtitle: "Yes"},
                        {title : "Images, content, & product pricing should be supplied in an organized fashion", subtitle: "Yes"},
                    ]
                },
            ],


        }
    }

    render() {
        return (
            <React.Fragment>
                <section className="section bg-light" id="pricing">
                    <Container fluid>
                        {/* section title */}
                        <SectionTitle title="Website Development Packages" desc="We create affordable and successful websites for small and medium sized businesses and organizations. We offer flexible pricing options that will fit anyone's budget." />

                        <Row className="align-items-center">
                            <Col xs="12" className="mt-4 pt-2">

                                        <Row>
                                            {/* pricing */}
                                            <Pricing action={this.props.action} pricings={this.state.pricing1} />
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
