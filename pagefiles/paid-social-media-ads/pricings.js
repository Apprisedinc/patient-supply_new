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
            pricing : [
                { id : 1, title : "Remarketing", price : 199 , duration : "mo", md:"4", lg:"4", buttonText: "Buy Now", btnLink: "/contact",
                    features : [
                        {title : "Monthly Ad Spend:", subtitle: "Minimum $199 or 10% of Ad Spend Over $2,000 Per Month"},
                        {title : "Platforms:", subtitle: "Facebook & Instagram"},
                        {title : "Account Access:", subtitle: "Admin"},
                        {title : "Reporting:", subtitle: "Yes"},
                        {title : "Review Calls:", subtitle: "No", disabled: true},
                        {title : "Goal Setting:", subtitle: "No", disabled: true},
                        {title : "Creative:", subtitle: "2 Starter (Static remarketing only)"},
                        {title : "Copy:", subtitle: "2 copy variations"},
                        {title : "Ad Refresh:", subtitle: "Every 3 months"},
                        {title : "Setup Fees:", subtitle: "$0"},

                    ]
                },
                { id : 2, title : "Local", price : 399 , duration : "mo", md:"4", lg:"4", buttonText: "Buy Now", btnLink: "/contact",
                    features : [
                        {title : "Monthly Ad Spend:", subtitle: "$500-$999"},
                        {title : "One State Included:", subtitle: "No Ecommerce"},
                        {title : "Platforms:", subtitle: "Facebook & Instagram"},
                        {title : "Account Access:", subtitle: "Admin"},
                        {title : "Reporting:", subtitle: "Yes"},
                        {title : "Review Calls:", subtitle: "Monthly"},
                        {title : "Goal Setting:", subtitle: "Yes"},
                        {title : "Creative:", subtitle: "2 Starter & 1 Premium"},
                        {title : "Copy:", subtitle: "4 copy variations"},
                        {title : "Ad Refresh:", subtitle: "Every 3 months"},
                        {title : "Setup Fees:", subtitle: "3 month - $449 / 6 month - $249 / 12 month - $0"},

                    ]
                },
                { id : 3, title : "Standard", isActive: true, price : 599 , duration : "mo", md:"4", lg:"4", buttonText: "Buy Now", btnLink: "/contact",
                    features : [
                        {title : "Monthly Ad Spend:", subtitle: "$1,000-$5,999"},
                        {title : "Platforms:", subtitle: "Facebook & Instagram"},
                        {title : "Account Access:", subtitle: "Admin"},
                        {title : "Reporting:", subtitle: "Yes"},
                        {title : "Review Calls:", subtitle: "Monthly"},
                        {title : "Goal Setting:", subtitle: "Yes"},
                        {title : "Creative:", subtitle: "2 Starter & 1 Premium"},
                        {title : "Copy:", subtitle: "6 copy variations"},
                        {title : "Ad Refresh:", subtitle: "Every 2 months"},
                        {title : "Setup Fees:", subtitle: "3 month - $649 / 6 month - $349 / 12 month - $0"},

                    ]
                },
            ],
            activeTab: '1',

        }
        this.toggleTab = this.toggleTab.bind(this);
    }
    toggleTab(tab) {
        if (this.state.activeTab !== tab) {
            this.setState({
              activeTab: tab
            });
          }
    }


    render() {
        return (
            <React.Fragment>
                <section className="section" id="pricing">
                    <Container >
                        {/* section title */}
                        <SectionTitle title="Social Media Ads Packages" desc="Choose one of our packages to reach new audiences and re-engage customers who have already visited your website." />

                        <Row className="align-items-center">
                            <Col xs="12" className="mt-4 pt-2">
                                        <Row>
                                            {/* pricing */}
                                            <Pricing pricings={this.state.pricing} action={this.props.action} />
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
