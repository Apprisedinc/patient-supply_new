// React Basic and Bootstrap
import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from 'reactstrap';
import Head from 'next/head'
import Nav from '../components/Layout/Topbar'
import Footer from '../components/Layout/Footer'
import ResponsiveEmbed  from 'react-responsive-embed'

// import images
import img404 from '../images/404.png';

class PageError extends Component {

    componentDidMount() {
      var getQueryStringParams = function(query) {
          return query
              ? (/^[?#]/.test(query) ? query.slice(1) : query)
                  .split('&')
                  .reduce((params, param) => {
                          let [key, value] = param.split('=');
                          params[key] = value ? decodeURIComponent(value.replace(/\+/g, ' ')) : '';
                          return params;
                      }, {}
                  )
              : {}
      };

      var query = getQueryStringParams(window.location.search.substring(1));
      document.getElementById('score').innerHTML = query['score']?query['score']:"42";
      document.getElementById('topnav').classList.add('nav-sticky');
    }
    constructor(props) {
        super(props);
        this.state = {

        }
    }

    render() {

        return (
            <React.Fragment>
                  <Head>
                    <title>Book Your Free Strategy Call - Apprised Marketing</title>
                    <link rel='icon' href='/favicon.ico' />
                  </Head>

                  <Nav />

                  <section className=" d-table w-100 bg-half bg-primary quiz-results " id="">
                  <div className="home-center ">
                      <div className="home-desc-center">
                          <Container>
                              <div className="circle circle-1">
                              </div>
                              <div className="circle circle-2">
                              </div>


                              <Row className="justify-content-center">
                              <Col lg="8" md="12" >
                                  <div className="text-center">
                                      <p className="h6 text-white mb-3">YOUR REPORT HAS BEEN EMAILED TO YOU</p>
                                      <div className="my-score">
                                      <p className="h4  mb-0 ">You Scored</p>
                                      <p className="h1 display-1 text-danger pt-0 mb-2" style={{lineHeight: "1"}}><span id="score">0</span>%</p>
                                      </div>
                                      <p className="h6 text-white font-italic mb-3">Which means there are some significant changes you need to make to your website to get it generating more leads.</p>
                                  </div>
                              </Col>
                              </Row>
                          </Container>
                      </div>
                  </div>
                  <div className="  w-100  pt-3  block-2 " id="">
                          <div className="circles">
                            <div className="circle-3">
                            </div>
                          </div>
                          <div className="home-center">
                              <div className="home-desc-center">
                                  <Container>
                                      <Row className="align-items-center">
                                      <Col lg="12" md="12" >
                                          <div className="text-center">
                                              <p className="h1 mb-0 text-white">Book in a STRATEGY CALL with me now </p>
                                              <p className="h2 mb-3 text-white">to discuss your report and how you can get more leads</p>
                                          </div>
                                      </Col>
                                      </Row>
                                  </Container>
                              </div>
                          </div>
                      </div>
                      </section>

                      <div className="position-relative">
                          <div className="shape overflow-hidden text-white">
                              <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
                              </svg>
                          </div>
                      </div>

                  <section className="position-relative pb-5 d-flex align-items-center calendly-form">
                              <Container>
                                  <Row className="justify-content-center">
                                      <Col lg={10} md={12} className="text-center">
                                      <div class="calendly-inline-widget" data-url="https://calendly.com/apprised-marketing/web-design-scale-session" style={{}}><iframe src="https://calendly.com/apprised_marketing/scale?embed_domain=apprisedmarketing.com&amp;embed_type=Inline&amp;primary_color=844cb0" width="100%" height="100%" frameborder="0"></iframe>
                                      </div></Col>
                                  </Row>

                                  <Row>
                                      <Col md="12" className="text-center">
                                          <a href="javascript:window.history.back();" className="btn btn-outline-primary mt-4 mr-2">Go Back</a>
                                          <a href="tel:7168170346" className="btn btn-primary mt-4">Call Us</a>
                                      </Col>
                                  </Row>
                              </Container>
                  </section>
                <Footer />

            </React.Fragment>
        );
    }
}
export default PageError;
