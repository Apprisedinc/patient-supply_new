// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';


//Import Components
import SectionTitle from "../../components/Shared/section-title";
import KeyFeatureBox from "./key-feature-box";
import PricingBox from "./boxes";

class KeyFeature extends Component {

    constructor(props) {
        super(props);
        this.state = {
            keyfeatures : [
                { icon : "mdi-responsive", title : "Facebook Business Manager" },
                { icon : "mdi-internet-explorer", title : "Product Catalog Configuration" },
                { icon : "mdi-cryengine", title : "Monthly Reporting" },
                { icon : "mdi-sass", title : "Facebook Ad Account Creation" },
                { icon : "mdi-check-decagram", title : "Pixel Installation" },
                { icon : "mdi-vector-bezier", title : "Routine Optimization" },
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
              <section className="section bg-light">
                        <Container>
                        {/* section title */}
                        <Row>
                          <Col md='6'>
                            <SectionTitle title="All Packages Include:" desc="" />
                            <Row>
                                <KeyFeatureBox keyfeatures={this.state.keyfeatures} />
                            </Row>
                          </Col>
                          <Col md='6'>
                            <SectionTitle title="Creative Suite" desc="Please use the creative suite to determine which creative options are included in each package." />
                            <Row>
                              <PricingBox pricings={this.state.pricings} />
                            </Row>
                          </Col>
                        </Row>
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default KeyFeature;
