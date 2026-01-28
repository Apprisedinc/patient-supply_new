import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col, Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap';
import classnames from 'classnames';


//Import Components
import SectionTitle from "../../components/Shared/section-title";
import Pricing from "../../components/Shared/pricing-box4";
import Pricing2 from "./pricing-box2";
import enterprise from '../../images/packages/enterprise.svg';
import smallBusiness from '../../images/packages/small-business.png';
import custom from '../../images/packages/custom.png';

class Price extends Component {
    constructor(props) {
        super(props);
        this.state = {
            pricing1 : [
                { id : 1, title : "S.L.I.M.", price : 699, duration : "mo", buttonText: "Get Started", btnLink: "/contact",
                    features : [
                        {title : "Analytics Reporting:", subtitle: "Yes"},
                        {title : "Onsite Implementation:", subtitle: "Yes"},
                        {title : "Google My Business:", subtitle: "Yes"},
                        {title : "Moz Local:", subtitle: "Yes"},
                        {title : "Ongoing Updates:", subtitle: "Yes"},
                        {title : "Onsite Blog:", subtitle: "1 / Month"},
                        {title : "Monthly Consulting:", subtitle: "2 Hours"},
                        {title : "Visual Asset:", subtitle: "1 / Month"},
                        {title : "Offsite Content:", subtitle: "1 / Month"},
                    ]
                },
                { id : 2, title : "S.L.I.M.+", isActive: true, price : 1249, duration : "mo", buttonText: "Get Started", btnLink: "/contact",
                    features : [
                        {title : "Analytics Reporting:", subtitle: "Yes"},
                        {title : "Onsite Implementation:", subtitle: "Yes"},
                        {title : "Google My Business:", subtitle: "Yes"},
                        {title : "Moz Local:", subtitle: "Yes"},
                        {title : "Ongoing Updates:", subtitle: "Yes"},
                        {title : "Onsite Blog:", subtitle: "2 / Month"},
                        {title : "Monthly Consulting:", subtitle: "3 Hours"},
                        {title : "Visual Asset:", subtitle: "2 / Month"},
                        {title : "Offsite Content:", subtitle: "2 / Month"},
                    ]
                },
                { id : 3, title : "Intermediate", price : 1899, duration : "mo", buttonText: "Get Started", btnLink: "/contact",
                    features : [
                        {title : "Analytics Reporting:", subtitle: "Yes"},
                        {title : "Onsite Implementation:", subtitle: "Yes"},
                        {title : "Google My Business:", subtitle: "Yes"},
                        {title : "Moz Local:", subtitle: "Yes"},
                        {title : "Ongoing Updates:", subtitle: "Yes"},
                        {title : "Onsite Blog:", subtitle: "2 / Month"},
                        {title : "Long Form Blog::", subtitle: "1 / Month"},
                        {title : "Monthly Consulting:", subtitle: "3 Hours"},
                        {title : "Visual Asset:", subtitle: "3 / Month"},
                        {title : "Offsite Content:", subtitle: "3 / Month"},
                    ]
                },
                { id : 4, title : "Standard", price : 2599 , duration : "mo", buttonText: "Get Started", btnLink: "/contact",
                    features : [
                        {title : "Analytics Reporting:", subtitle: "Yes"},
                        {title : "Onsite Implementation:", subtitle: "Yes"},
                        {title : "Google My Business:", subtitle: "Yes"},
                        {title : "Moz Local:", subtitle: "Yes"},
                        {title : "Ongoing Updates:", subtitle: "Yes"},
                        {title : "Onsite Blog:", subtitle: "3 / Month"},
                        {title : "Long Form Blog::", subtitle: "1 / Month"},
                        {title : "Monthly Consulting:", subtitle: "5 Hours"},
                        {title : "Visual Asset:", subtitle: "4 / Month"},
                        {title : "Offsite Content:", subtitle: "4 / Month"},
                    ]
                },
            ],
            pricing : [
                { id : 1, title : "S.L.I.M.", price : 349 , duration : "mo", md:"4", lg:"4", buttonText: "Get Started", btnLink: "/contact", icon: smallBusiness,
                    features : [
                        {
                          letter: "S",
                          points: [
                            {title: "3 Posts a Month"},
                            {title: "Simultaneous Postings to all Social Platforms (FB, Insta, Twitter)"},
                            {title: "Content Review & Approval Process"}
                          ]
                        },
                        {
                          letter: "L",
                          points: [
                            {title: "Search Engine Optimization (SEO)"},
                            {title: "Local Search Optimization"},
                            {title: "Citation Management"},
                            {title: "Map Optimization"},
                            {title: "Review Generation & Management"},
                          ]
                        },
                        {
                          letter: "I",
                          points: [
                            {title: "Analytics Dashboard"},
                            {title: "Client Portal"},
                            {title: "24/7 Support System"},
                            {title: "Ability to edit website"},
                            {title: "Integrate with current infastructure"},
                          ]
                        },
                        {
                          letter: "M",
                          points: [
                            {title: "Website Design & Development"},
                            {title: "Mobile Friendly Websites"},
                            {title: "Security & Backups"},
                          ]
                        },
                    ]
                },
      /*          { id : 2, title : "SLIM Premium", price : 999 , duration : "mo", md:"4", lg:"4", buttonText: "Get Started", btnLink: "/contact",
                    icon: enterprise,
                    features : [
                      {
                        letter: "S",
                        points: [
                          {title: "3-5 Posts a Week", extra:true},
                          {title: "Simultaneous Postings to all Social Platforms (FB, Insta, Twitter)"},
                          {title: "Content Review & Approval Process"}
                        ]
                      },
                      {
                        letter: "L",
                        points: [
                          {title: "Search Engine Optimization (SEO)"},
                          {title: "Local Search Optimization"},
                          {title: "Citation Management"},
                          {title: "Map Optimization"},
                          {title: "Review Generation & Management"},
                        ]
                      },
                      {
                        letter: "I",
                        points: [
                          {title: "Analytics Dashboard"},
                          {title: "Client Portal"},
                          {title: "24/7 Support System"},
                          {title: "Ability to edit website"},
                          {title: "Integrate with current infastructure"},
                        ]
                      },
                      {
                        letter: "M",
                        points: [
                          {title: "Website Design & Development"},
                          {title: "Mobile Friendly Websites"},
                          {title: "Security & Backups"},
                        ]
                      }
                    ]
                }, */
                { id : 2, title : "S.L.I.M.+", price : 649 , duration : "mo", md:"4", lg:"4", buttonText: "Get Started", btnLink: "/contact",
                    icon: enterprise,
                    features : [
                      {
                        letter: "S",
                        points: [
                          {title: "3-5 Posts a Month", extra:true},
                          {title: "Simultaneous Postings to all Social Platforms (FB, Insta, Twitter)"},
                          {title: "Content Review & Approval Process"}
                        ]
                      },
                      {
                        letter: "L",
                        points: [
                          {title: "Search Engine Optimization (SEO)"},
                          {title: "Local Search Optimization"},
                          {title: "Citation Management"},
                          {title: "Map Optimization"},
                          {title: "Review Generation & Management"},
                        ]
                      },
                      {
                        letter: "I",
                        points: [
                          {title: "Analytics Dashboard"},
                          {title: "Client Portal"},
                          {title: "24/7 Support System"},
                          {title: "Ability to edit website"},
                          {title: "Integrate with current infastructure"},
                        ]
                      },
                      {
                        letter: "M",
                        points: [
                          {title: "Website Design & Development"},
                          {title: "Mobile Friendly Websites"},
                          {title: "Security & Backups"},
                        ]
                      },
                      {
                        title: "Pay-per Click Advertising (Up to $2,500 Ad Spend)",
                        points: [
                          {title: "Google Ads Pay per click", extra:true},
                          {title: "Next-door Ads", extra:true},
                        ]
                      },
                    ]
                },
                { id : 3, title : "Custom Plan", price : <p className="h3 font-weight-normal">TBD</p> , duration : "mo", md:"4", lg:"4", buttonText: "Get Started", btnLink: "/contact",
                    icon: custom,
                    features : [
                      {
                        title: "Create Your Custom Plan!",
                        points: [
                          {title: "Goal Discovery & Strategy Planning", extra:true},
                          {title: "Interactive Reporting Dashboard", extra:true},
                          {title: "Search Engine Marketing Campaign", extra:true},
                          {title: "Website Built by Apprised", extra:true},
                          {title: "Advanced E-Commerce Functionality", extra:true},
                          {title: "+ many more", extra:true},
                        ]
                      },
                      {
                        letter: "S",
                        points: [
                          {title: "3-5 Posts a Month", extra:true},
                          {title: "Simultaneous Postings to all Social Platforms (FB, Insta, Twitter)"},
                          {title: "Content Review & Approval Process"}
                        ]
                      },
                      {
                        letter: "L",
                        points: [
                          {title: "Search Engine Optimization (SEO)"},
                          {title: "Local Search Optimization"},
                          {title: "Citation Management"},
                          {title: "Map Optimization"},
                          {title: "Review Generation & Management"},
                        ]
                      },
                      {
                        letter: "I",
                        points: [
                          {title: "Analytics Dashboard"},
                          {title: "Client Portal"},
                          {title: "24/7 Support System"},
                          {title: "Ability to edit website"},
                          {title: "Integrate with current infastructure"},
                        ]
                      },
                      {
                        letter: "M",
                        points: [
                          {title: "Website Design & Development"},
                          {title: "Mobile Friendly Websites"},
                          {title: "Security & Backups"},
                        ]
                      },
                      {
                        title: "Pay-per Click Advertising (Up to $2,500 Ad Spend)",
                        points: [
                          {title: "Google Ads Pay per click", extra:true},
                          {title: "Next-door Ads", extra:true},
                        ]
                      },

                    ]
                },
            ],
            pricing2 : [
                { id : 1, title : "Basic", price : 1249, duration : "mo", buttonText: "Get Started", btnLink: "/contact",
                    features : [
                        {title : "Analytics Reporting:", subtitle: "Yes"},
                        {title : "Onsite Implementation:", subtitle: "Yes"},
                        {title : "Onsite Blog:", subtitle: "2 / Month"},
                        {title : "Monthly Consulting:", subtitle: "3 Hours"},
                        {title : "Visual Asset:", subtitle: "2 / Month"},
                        {title : "Offsite Content:", subtitle: "2 / Month"},
                    ]
                },
                { id : 2, title : "Intermediate", price : 1899, duration : "mo", buttonText: "Get Started", btnLink: "/contact",
                    features : [
                        {title : "Analytics Reporting:", subtitle: "Yes"},
                        {title : "Onsite Implementation:", subtitle: "Yes"},
                        {title : "Onsite Blog:", subtitle: "2 / Month"},
                        {title : "Long Form Blog::", subtitle: "1 / Month"},
                        {title : "Monthly Consulting:", subtitle: "3 Hours"},
                        {title : "Visual Asset:", subtitle: "3 / Month"},
                        {title : "Offsite Content:", subtitle: "3 / Month"},
                    ]
                },
                { id : 3, title : "Standard", isActive: true, price : 2599, duration : "mo", buttonText: "Get Started", btnLink: "/contact",
                    features : [
                        {title : "Analytics Reporting:", subtitle: "Yes"},
                        {title : "Onsite Implementation:", subtitle: "Yes"},
                        {title : "Onsite Blog:", subtitle: "3 / Month"},
                        {title : "Long Form Blog::", subtitle: "1 / Month"},
                        {title : "Monthly Consulting:", subtitle: "5 Hours"},
                        {title : "Visual Asset:", subtitle: "4 / Month"},
                        {title : "Offsite Content:", subtitle: "4 / Month"},
                    ]
                },
                { id : 4, title : "Advanced",  price : 3599, duration : "mo", buttonText: "Get Started", btnLink: "/contact",
                    features : [
                        {title : "Analytics Reporting:", subtitle: "Yes"},
                        {title : "Onsite Implementation:", subtitle: "Yes"},
                        {title : "Onsite Blog:", subtitle: "3 / Month"},
                        {title : "Long Form Blog::", subtitle: "2 / Month"},
                        {title : "Monthly Consulting:", subtitle: "10 Hours"},
                        {title : "Visual Asset:", subtitle: "5 / Month"},
                        {title : "Offsite Content:", subtitle: "5 / Month"},
                    ]
                },
                { id : 5, title : "Professional",  price : 4899, duration : "mo", buttonText: "Get Started", btnLink: "/contact",
                    features : [
                        {title : "Analytics Reporting:", subtitle: "Yes"},
                        {title : "Onsite Implementation:", subtitle: "Yes"},
                        {title : "Onsite Blog:", subtitle: "4 / Month"},
                        {title : "Long Form Blog::", subtitle: "2 / Month"},
                        {title : "Monthly Consulting:", subtitle: "10 Hours"},
                        {title : "Visual Asset:", subtitle: "6 / Month"},
                        {title : "Offsite Content:", subtitle: "8 / Month"},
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
                    <Container fluid={true} noGutters={true}>
                        {/* section title */}
                        <SectionTitle title="SEO Packages" desc="We are dedicated to the success of our clients, following ethical guidelines, and working with the search engines latest updates." />

                        <Row className="align-items-center">
                            <Col xs="12" className="mt-4 pt-2">
                                <div className="text-center">
                                    <Nav pills className="rounded-pill justify-content-center d-inline-block border py-1 px-2">
                                        <NavItem className="d-inline-block mr-1">
                                            <NavLink
                                                className={classnames({active: this.state.activeTab === '1'},'px-3','rounded-pill','monthly')}
                                                onClick={() => { this.toggleTab('1'); }}
                                            >
                                                Local SEO
                                            </NavLink>
                                        </NavItem>
                                        <NavItem className="d-inline-block">
                                            <NavLink
                                                className={classnames({active: this.state.activeTab === '2'},'px-3','rounded-pill','yearly')}
                                                onClick={() => { this.toggleTab('2'); }}
                                            >
                                                National SEO
                                            </NavLink>
                                        </NavItem>
                                    </Nav>
                                </div>

                                <TabContent activeTab={this.state.activeTab}>
                                    <TabPane tabId="1">
                                      <Container>
                                        <Row>
                                            {/* pricing */}
                                            <Pricing2 action={this.props.action} pricings={this.state.pricing} />
                                        </Row>
                                      </Container>
                                    </TabPane>

                                    <TabPane tabId="2">
                                    <Row>
                                            {/* pricing */}
                                            <Pricing action={this.props.action}  pricings={this.state.pricing2} />
                                        </Row>
                                    </TabPane>
                                </TabContent>
                            </Col>
                        </Row>
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Price;
