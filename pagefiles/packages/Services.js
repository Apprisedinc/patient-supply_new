// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';


//Import Components
import SectionTitle from "../../components/Shared/section-title";
import KeyFeatureBox from "./key-feature-box";
import PricingBox from "./boxes";
import ScrollspyNav from './ScrollspyNav';

class KeyFeature extends Component {

    constructor(props) {
        super(props);
        this.state = {
          keyfeatures : [
              { items: [
                { icon : "mdi-responsive", title : "Social Media Growth" },
                { icon : "mdi-internet-explorer", title : "Content Creation" },
                { icon : "mdi-cryengine", title : "Branding & Customer Engagement" } ],
                letter: "S"
              },
              { items:[
                { icon : "mdi-check-decagram", title : "Local SEO" },
                { icon : "mdi-sass", title : "Directory & Citation Management" },
                { icon : "mdi-vector-bezier", title : "Review Generation & Management" },],
                letter: "L"
              },
              { items:[

                { icon : "mdi-check-decagram", title : "Client Portal" },
                { icon : "mdi-cryengine", title : "Analytics Dashboard" },
                { icon : "mdi-sass", title : "24/7 Support System" },],
                letter: "I"
              },
              { items:[
                { icon : "mdi-vector-bezier", title : "Website Design & Development" },
                { icon : "mdi-internet-explorer", title : "Mobile Friendly Websites" },
                { icon : "mdi-cryengine", title : "Security & Backups" },],
                letter: "M"
              }
            ],
            pricings : [
                { id : 1, isActive: true,  lg: 6, md: 6, title : "Starter",
                    features : [
                        {title : "Static Image"},
                        {title : "Carousel"},
                        {title : "Simple Animation"},
                    ]
                },
                { id : 2, isActive: true, lg: 6, md: 6, title : "Premium",
                    features : [
                        {title : "Custom Gif"},
                        {title : "Video"},
                    ]
                },
            ]
        }
    }






    render() {
        return (
            <React.Fragment>
              <section className="section  our-skills">
                        <Container>
                          <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="200" className="circle"></div>
                        {/* section title */}
                        <Row>
                          {
                              this.state.keyfeatures.map((feature, key) =>
                              <Col md="6" lg="3" xs="6" key={key} className="mb-3 px-2"  name="keyfeature">
                                <div className="ourskills-box px-1 pt-4 pb-3  p-md-3 py-md-4 h-100" >
                                    <div className="ourskills-letter">{feature.letter}</div>
                                          {
                                            feature.items.map((item, key) =>
                                            <div className="my-2 my-md-3 pt-1 d-flex" data-aos="fade-left" data-aos-duration="600" data-aos-delay={100 + key*100}>
                                                <div className="icon text-left  ">
                                                    <i className={"mdi skill-icon mdi-menu-right"}></i>
                                                </div>
                                                <div className="content">
                                                    <p className="skill-title  mb-0">{item.title}</p>
                                                </div>
                                            </div>)
                                          }
                                </div>
                              </Col>
                              )
                          }
                          <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="200" className="circle"></div>

                            </Row>
                            <Row>
                          <Col md="4"className="text-center">
                          </Col>
                          <Col md="4"className="pt-3 text-center get-started">
                            <div data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200" className="circle"></div>
                          <ScrollspyNav
                                scrollTargetIds={["pricing"]}
                                activeNavClass="active"
                                scrollDuration="800"
                                headerBackground="true">
                                  <a href="#pricing" className="btn btn-primary d-block d-md-inline-block rounded mouse-down mr-2 mb-2">
                                     See More <i className="mdi mdi-arrow-down-drop-circle"></i>
                                   </a>

                              </ScrollspyNav>

                          </Col>
                        </Row>
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default KeyFeature;
