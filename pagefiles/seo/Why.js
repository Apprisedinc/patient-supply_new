// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';

//Import Components
import SectionTitle from "../../components/Shared/section-title";
import FeatureBox from "./feature-box-2";

//import images
import featureImg from '../../images/digital/seo.gif';

class Feature extends Component {

    constructor(props) {
        super(props);
        this.state = {
            features : [
                { icon : "mdi-cryengine", title : "Outrank Your Competition", desc : "Rank for keywords in your niche on search engines. Find a package that fits your budget today." },
                { icon : "mdi-check-decagram", title : "Multiple Options. No Annual Contracts.", desc : "Sleep easier without long term contracts and find a package that fits within your budget." },
            ]
        }
    }

    componentDidMount(){
        var sectionTitles=document.getElementsByName("maintitle");
        sectionTitles[0].classList.remove("mb-4");
        sectionTitles[0].classList.remove("pb-2");
        sectionTitles[0].classList.add("mb-60");
    }
    render() {
        return (
            <React.Fragment>
                <section className="section bg-light">
                    <Container>
                        {/* section title */}

                        <Row className="justify-content-center align-items-center">
                            <Col lg="6" md="6">
                            <SectionTitle title="Why Apprised Marketing?" desc="At Apprised Marketing we are specialized in SEO because we understand that search engine optimization is digital real estate. The most effective marketing strategies begin with an online search strategy. Over 97% of all online interactions start with a search engine query. Over 80% don't make it past the first page before making a selection." />
                                <Row>
                                    <FeatureBox features={this.state.features} />
                                </Row>
                            </Col>
                            <Col lg="6" md="6" xs="12" className="pt-2 pt-sm-0 text-center text-md-right">
                                <img src={featureImg} className="img-fluid" alt="" />
                            </Col>
                        </Row>
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Feature;
