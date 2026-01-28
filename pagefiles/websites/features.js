import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'reactstrap';

// import images
import img1 from '../../images/icon/art-and-design.svg';
import img2 from '../../images/icon/smartphone.svg';
import img3 from '../../images/icon/clock.svg';

//Import Components
import FeatureTitle from './feature-title';

class Features extends Component {
    state = {
        features : [
            { id : 1, img : img2, title : "Fully Secured", desc : "All of our websites are secured with the latest technologies to provide you and your users with the best experience." },
            { id : 2, img : img1, title : "Versatile Design", desc : "Our talented team of web designers & developers creates beautiful looking websites with strong focus on quailty." },
            { id : 3, img : img3, title : "High Performance", desc : "We build websites that load fast, work fast and deliver the best results. Fast load speed is our top priority." },
        ]
    }
    render() {
        return (
            <React.Fragment>
                <Container>
                    {/* render feature title */}
                    <FeatureTitle  title="Why Apprised?" desc="Apprised Marketing is a full-service web design and development agency. We offer well crafted, flawlessly optimized, feature rich websites that will help you reach your business goals." badgeColor="primary" />
                    <Row>
                        {
                            this.state.features.map((feature, key) =>
                                <Col md="4" xs="12" key={key} className="mt-4 pt-2">
                                    <div className= {feature.id === 2 ? "bg-primary text-center p-4 py-5 rounded" : "text-center p-4 py-5 rounded"}>
                                        <div className={feature.id === 2 ? "p-3 bg-white rounded shadow d-inline-block" : "p-3 bg-light rounded shadow d-inline-block"}>
                                            <img src={feature.img} className="avatar avatar-small" alt=""/>
                                        </div>
                                        <div className="mt-4">
                                            <p  className={ feature.id === 2 ? "h5 text-white" : "h5 text-dark"}>{feature.title}</p>
                                            <p className={ feature.id === 2 ? "text-white mt-3 mb-0" : "text-muted mt-3 mb-0"}>{feature.desc}</p>
                                        </div>
                                    </div>
                                </Col>
                            )
                        }
                    </Row>
                </Container>
            </React.Fragment>
        );
    }
}

export default Features;
