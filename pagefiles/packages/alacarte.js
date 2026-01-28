import React, { Component } from 'react';
import { Container, Row, Col, Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap';
import classnames from 'classnames';


//Import Components
import SectionTitle from "../../components/Shared/section-title";
import Pricing from "./pricing-box3";

import enterprise from '../../images/packages/enterprise.svg';
import img from '../../images/packages/alacarte.jpg';
import google from '../../images/packages/google.jpg';
import facebook from '../../images/packages/facebook.jpg';
import instagram from '../../images/packages/instagram.jpg';

class Price extends Component {
    constructor(props) {
        super(props);
        this.state = {
            pricing : [
                { id : 1, title : "Logo Design", price : 150 , duration : "mo", md:"4", lg:"4", buttonText: "Select", btnLink: "/contact", img: google,
                    features : [
                    ]
                },
                { id : 2, title : "Animated Video", price : 250 , duration : "mo", md:"4", lg:"4", buttonText: "Select", btnLink: "/contact", img: facebook,
                    features : [
                    ]
                },
                { id : 3, title : "Social Media Setup (3 Accounts)", price : 250 , duration : "mo", md:"4", lg:"4", buttonText: "Select", btnLink: "/contact", img: instagram,
                    features : [
                    ]
                },
                { id : 4, title : "Google Ads", price : 450 , duration : "mo", md:"4", lg:"4", buttonText: "Select", btnLink: "/contact", img: google,
                    features : [
                    ]
                },
                { id : 5, title : "Facebook Lead Generation", price : 500 , duration : "mo", md:"4", lg:"4", buttonText: "Select", btnLink: "/contact", img: facebook,
                    features : [
                    ]
                },
                { id : 6, title : "Consulting", price : "75/h" , duration : "mo", md:"4", lg:"4", buttonText: "Select", btnLink: "/contact", img: instagram,
                    features : [
                    ]
                },
                { id : 7, title : "Chat Bot", price : 50, duration : "mo", md:"4", lg:"4", buttonText: "Select", btnLink: "/contact", img: facebook,
                    features : [
                    ]
                },
                { id : 7, title : "1 Page", price : 375, duration : "mo", md:"4", lg:"4", buttonText: "Select", btnLink: "/contact", img: google,
                    features : [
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
                <section className="section package-alacarte" style={{ backgroundImage: `url(${img})`, backgroundSize: "cover" }} id="alacarte">
                    <div className="bg-overlay"></div>

                    <Container >
                        {/* section title */}
                        <div className="justify-content-center row">
                          <div className="text-center col-12 text-white">
                            <div className="section-title mb-3 pb-2" name="maintitle">
                              <p className="h1 mb-4 alacarte-title" name="sectiontitle" >À la Carte</p>
                              <p className="para-desc mx-auto mb-0" name="sectiondesc" >Our digital marketing services can be purchased individually.</p>
                            </div>
                          </div>
                        </div>
                        <div className="align-items-center mt-2y pt-2 alacarte-items">
                                            {/* pricing */}
                              <Pricing pricings={this.state.pricing} action={this.props.action} />
                        </div>
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Price;
