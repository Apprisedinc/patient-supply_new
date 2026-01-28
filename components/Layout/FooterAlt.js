import React, { Component } from 'react';
import Link from 'next/link'
import { Container, Row, Col, Form, Input, Label } from 'reactstrap';

// import images
import americanEx from '../../images/payments/american-ex.png';
import discover from '../../images/payments/discover.png';
import masterCard from '../../images/payments/master-card.png';
import paypal from '../../images/payments/paypal.png';
import visa from '../../images/payments/visa.png';
import logo from '../../images/conversion/logo-white.png';

class Footer extends Component {

  constructor(props) {
    super(props);
    this.state = {
        grid1 : [
            { title : "Home", link : "/" },
            { title : "Services", link : "#" },
            { title : "Contact Us", link : "/contact" },
            { title : "Blueprint", link : "/conversion" },
            { title : "Privacy Policy", link : "/privacy-policy" },
            { title : "Terms of Services", link : "/terms" },
        ],
        grid2 : [
            { title : "Website Development", link : "/website-design" },
            { title : "Search Engine Optimization", link : "/seo" },
            { title : "Google Ads PPC Management", link : "/google-ads-ppc-management" },
            { title : "Paid Social Media Ads", link : "/paid-social-media-ads" },
            { title : "Social Media Content Creation", link : "/smm" },
        ],
    };
  }

  render() {
    return (
      <React.Fragment>
        <footer className={this.props.isLight ? "footer bg-light" : "footer footer-alt"}>
            <Container>
                <Row className=" mb-3 justify-content-center">
                    <Col lg={{size:"7"}} xs="12" className="mb-0 mb-md-4 pb-0 pb-md-2  text-center" name="footercolumn">


                    </Col>
                </Row>
                <Row>
                    <Col lg="6" md="4" xs="12" className="mt-4 mt-sm-0 pt-2 pt-sm-0" name="footercolumn">
                      <Link href="/"><a className={this.props.isLight ? "logo-footer text-dark" : "logo-footer"} ><img src={logo} className="logo-img" /></a></Link>
                          <p className={ this.props.isLight ? "mt-4 text-muted" : "mt-4"}>Apprised Marketing is a full-stack digital marketing agency. We hand build websites and integrate performance-focused solutions to help launch, scale, and ignite businesses of all sizes and industries.</p>
                          <Row className="justify-content-center ">
                              <Col lg="6" md="12">
                                <div className="contact-detail mt-3">
                                    <div className="icon mt-3 float-left">
                                        <i className="mdi mdi-email-variant text-white mdi-36px mr-3"></i>
                                    </div>
                                    <div className="content text-left mt-3 overflow-hidden d-block">
                                        <h4 className="title font-weight-bold text-white mb-0">Email</h4>
                                        <a href="mailto:hello@apprisedmarketing.com" className="text-white h6">hello@apprisedmarketing.com</a>
                                    </div>
                                </div>


                              </Col>
                              <Col lg="6" md="12">
                              <div className="contact-detail mt-3">
                                  <div className="icon mt-3 float-left">
                                      <i className="mdi mdi-phone text-white mdi-36px mr-3"></i>
                                  </div>
                                  <div className="content text-left mt-3 overflow-hidden d-block">
                                      <h4 className="title font-weight-bold text-white mb-0">Phone</h4>
                                      <a href="tel:7168170346" className="text-white h6">(716) 817-0346</a>
                                  </div>

                              </div>

                              </Col>
                          </Row>

                      </Col>
                      <Col lg="3" md="4" xs="12" className="mt-4 mt-sm-0 pt-2 pt-sm-0" name="footercolumn">
                          <p className={this.props.isLight ? "h6 text-dark" : "text-light h6 text-uppercase"}>Quick Links</p>
                          <ul className="list-unstyled footer-list mt-4">
                              {
                                  this.state.grid1.map((grid, key) =>
                                  <li key={key}><Link href={grid.link}><a className={this.props.isLight ? "text-muted" : "text-foot"}> {grid.title}</a></Link></li>
                                  )
                              }
                          </ul>
                    </Col>

                    <Col lg="3" md="4" xs="12" className="mt-4 mt-sm-0 pt-2 pt-sm-0" name="footercolumn">
                    <p className={this.props.isLight ? "h6 text-dark" : "text-light h6 text-uppercase"}>Services</p>
                    <ul className="list-unstyled footer-list mt-4">
                        {
                            this.state.grid2.map((grid, key) =>
                            <li key={key}><Link href={grid.link}><a className={this.props.isLight ? "text-muted" : "text-foot"}> {grid.title}</a></Link></li>
                            )
                        }
                    </ul>
                    </Col>

                    <Col lg="3" md="4" xs="12" className="mt-4 mt-sm-0 pt-2 pt-sm-0" name="footercolumn">
                    </Col>
                </Row>
            </Container>
        </footer>
        <footer className="footer footer-bar footer-alt">
            <Container className="text-center">
                <Row className="align-items-center">
                    <Col sm="6">
                        <div className="text-sm-left">
                            <p className="mb-0">© 2021 <Link href="/" ><a className="text-white">Apprised Marketing</a></Link>.</p>
                        </div>
                    </Col>

                </Row>
            </Container>
        </footer>
      </React.Fragment>
    );
  }
}

export default Footer;
