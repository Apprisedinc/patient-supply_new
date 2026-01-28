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
                <FeatureTitle  title="We love the work we do" desc="And so will you." badgeColor="white" />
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
                        <Link href="portfolio"><a className="btn btn-primary">See Our Work <i className="mdi mdi-arrow-right"></i></a></Link>
                    </Col>
                </Row>

              </Container>
            </section>
         </React.Fragment>
        );
    }
}

export default Portfolio;
