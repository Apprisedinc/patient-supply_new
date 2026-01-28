import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from 'reactstrap';
import { Parallax } from 'react-scroll-parallax';

// import images
import img1 from '../../images/portfolio/layer-1.png';
import img2 from '../../images/portfolio/layer-2.png';

//Import Components
import FeatureTitle from './feature-title';

class Portfolio extends Component {
    state = {
    }
    render() {
        return (
            <React.Fragment>
            <section className="section bg-light">
              <Container>
                {/* render feature title */}
                <FeatureTitle  title="." badgeColor="white" />
                <Row className="justify-content-center">
                    <Col xs="12" className="text-center">
                        <div className="section-title mb-4 pb-2">
                            <span className={"badge badge-white" + " rounded mb-2"}></span>
                            <h3 className="h4 title mb-4">We build 50+ sites, every year</h3>
                            <p className="text-muted para-desc mx-auto mb-0"></p>
                        </div>
                    </Col>
                </Row>

                <Row className="portfolio-paralax">
                  <img  className="img-fluid paralax-1" src={img1} />
                  <div className=" paralax-2">
                    <Parallax className="custom-class " y={["-150px", "50px"]}>
                      <img className="img-fluid" src={img2} />
                    </Parallax>
                  </div>
                </Row>
                <Row className="justify-content-center">
                    <Col xs="12" className="text-center mt-4 pt-2">
                        <Link href="portfolio"><a className="btn btn-primary">See Projects <i className="mdi mdi-arrow-right"></i></a></Link>
                    </Col>
                </Row>

              </Container>
            </section>
         </React.Fragment>
        );
    }
}

export default Portfolio;
