// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col, Alert, Form, FormGroup, Button, Input, Label } from 'reactstrap';
import Link from 'next/link';
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';

import bg from '../../images/conversion/contact-bg.png';
import circle from '../../images/conversion/big-circle.svg';


class ContactForm extends Component {

    constructor(props) {
        super(props);
    }

    render() {
        return (
          <React.Fragment><ParallaxProvider>
              <section className="section " id="questions" style={{ backgroundImage: `url(${bg})` }}>
                  <div class="circles circle-1"></div>
                  <div class="circles circle-2"></div>

                  <Container>
                      <Row className="justify-content-center">
                          <Col lg="8" md="12">
                              <Parallax x={["20px", "-20px"]} >

                              <img className="big-circle" src={circle}/>
                              </Parallax>
                              <div className="section-title ">
                              <div className="title-heading text-center ">
                                  <p className="h1  text-white mb-4 questions-title">STILL GOT A FEW QUESTIONS?</p>
                                  <p className="text-light questions-desc mb-0">Book your 30 minute strategy call today to find out how a Sales Driven Website can explode your online marketing</p>
                                  <div  className="mb-5">
                                      <Link href='tel:716-817-0346'><a className="btn btn-light">Give Us A Call Now</a></Link> &nbsp
                                      <Link href='mailto:hellO@apprisedmarketing.com'><a className="btn btn-light">Email Us</a></Link>
                                  </div>

                                  <ul className="list-unstyled social-media mb-0 mt-4">
                                    <li className="list-inline-item mr-1"><a href="https://www.facebook.com/ApprisedMarketing" className="" ><i className="mdi mdi-facebook" title="Facebook"></i></a></li>
                                    <li className="list-inline-item mr-1"><a href="https://www.instagram.com/apprised_marketing/" className="" ><i className="mdi mdi-instagram" title="Instagram"></i></a></li>
                                    <li className="list-inline-item mr-1"><a href="https://twitter.com/ApprisedAgency" className="" ><i className="mdi mdi-twitter" title="Twitter"></i></a></li>
                                  </ul>

                              </div>

                              </div>
                          </Col>
                      </Row>
                  
                  </Container>
              </section>
            </ParallaxProvider></React.Fragment>
        );
    }
}

export default ContactForm;
