// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col, Alert, Form, FormGroup, Button, Input, Label } from 'reactstrap';
import Link from 'next/link';
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';

import bg from '../../images/conversion/contact-bg.png';
import circle from '../../images/conversion/big-circle.svg';

class ContactForm extends Component {
      componentDidMount () {
        const script = document.createElement("script");
        script.src = "https://msgsndr.com/js/form_embed.js";
        script.async = true;

        document.body.appendChild(script);
    }

    constructor(props) {
        super(props);
    }

    render() {
        return (
          <React.Fragment><ParallaxProvider>
              <section className="section " id="blueprintdownload" style={{ backgroundImage: `url(${bg})` }}>
                  <div class="circles circle-1"></div>
                  <div class="circles circle-2"></div>

                  <Container>
                      <Row className="justify-content-center">
                          <Col lg="10" md="12">
                              <Parallax x={["20px", "-20px"]} >

                              <img className="big-circle" src={circle}/>
                              </Parallax>
                              <div className="section-title ">
                              <div className="title-heading text-center ">
                                  <p className="h1  text-white mb-4 blueprint-download-title">Enter Your Details To Download The Blueprint</p>
                                  <p className="text-light questions-desc mb-0">The Blueprint that shows you how to get 60+ Leads per month from your Website</p>
                                  <div  className="mb-5">
                                    <iframe src="https://msgsndr.com/widget/form/yqCXOxleS7jNGCK366ks" style={{"border":"none","width":"100%"}} scrolling="no" id="yqCXOxleS7jNGCK366ks">
                                    </iframe>
                                  </div>
                              </div>

                              </div>
                          </Col>
                          <Col lg="8" md="12">

                          </Col>

                      </Row>
                  </Container>
              </section>
            </ParallaxProvider></React.Fragment>
        );
    }
}

export default ContactForm;
