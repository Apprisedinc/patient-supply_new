import React, { Component } from 'react';
import { Container, Row, Col, Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap';
import classnames from 'classnames';


//Import Components
import SectionTitle from "../../components/Shared/section-title";
import Pricing from "./pricing-box2";

import enterprise from '../../images/packages/enterprise.svg';
import smallBusiness from '../../images/packages/small-business.png';
import custom from '../../images/packages/custom.png';

class Price extends Component {
    constructor(props) {
        super(props);
        this.state = {
            pricing : [
                { id : 1, title : "S.L.I.M.", price : 349 , duration : "mo", md:"4", lg:"4", buttonText: "Get Started", btnLink: "/contact", icon: smallBusiness,
                    features : [
                        {
                          letter: "S",
                          points: [
                            {title: "3 c"},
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
                <section className="section package-prices" id="pricing">
                    <Container >
                        {/* section title */}
                        <div className="justify-content-center row">
                          <div className="text-center col-12">
                            <div className="section-title mb-4 pb-2" name="maintitle">
                              <h3 className="h1 mb-4 text-uppercase" name="sectiontitle"  >GddMB<br className="d-block d-md-none"/><span className="text-primary">Management</span></h3>
                              <p className="text-muted para-desc mx-auto mb-0" name="sectiondesc"  >Choose one of our packages to reach new audiences and re-engage customers who have already visited your website.</p>
                            </div>
                          </div>
                        </div>
                        <Row className="align-items-center">
                            <Col xs="12" className="mt-4 pt-2">
                                        <Row>
                                            {/* pricing */}
                                            <Pricing pricings={this.state.pricing} action={this.props.action} />
                                        </Row>
                            </Col>
                        </Row>
                        <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="200" className="circle"></div>
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Price;
