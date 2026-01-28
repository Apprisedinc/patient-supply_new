// React Basic and Bootstrap
import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'reactstrap';

//Import Counter Box
import CounterBox from "./counter-box";

// Import images
import laptop from '../../images/social/hero.png';

class Counter extends Component {

    constructor(props) {
        super(props);
        this.state = {
            counters : [
                { title : "Happy Clients", end : 115, postFix : "+", desc : "" },
                { title : "Awards", end : 5, postFix : "+", desc : "" },
                { title : "Average Enagement Growth", end : 167, postFix : "%", desc : "" },
            ]
        }

    }
    render() {
        return (
            <React.Fragment>
                    <section className="section" id="about">
                        <Container>
                            <Row className="align-items-center">
                                <Col md={{size:6, order:1}} xs={{order:2}} className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                                    <div className="section-title mr-lg-5">
                                        <h4 className="title mb-4">Best Content for Your Social Media Accounts</h4>
                                        <p className="text-muted"><span className="text-primary">Apprised</span> Marketing offers social media content that efficienly resonates with your target audience and brings your brand to life. We can use your brand’s creative themes and build content which truly reaches your customers, no matter which platform or device they’re using. We have years of experience managing social media and creating engaging content for all types of companies from small businesses to the world’s biggest brands. Our team knows what works.</p>
                                        <a href="#" onClick={this.props.action} className="btn btn-outline-primary">Start Now <i className="mdi mdi-chevron-right"></i></a>
                                    </div>
                                </Col>

                                <Col md={{size:6, order:1}} xs={{order:1}}>
                                    <img src={laptop} className="img-fluid" alt="" />
                                </Col>
                            </Row>
                        </Container>

                        <Container className="">
                            <Row className="justify-content-center" id="counter">
                                <CounterBox counters={this.state.counters} />
                            </Row>
                        </Container>
                    </section>
            </React.Fragment>
        );
    }
}

export default Counter;
