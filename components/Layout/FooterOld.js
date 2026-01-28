import React, { Component } from 'react';
import Link from 'next/link'
import { Container, Row, Col, Form, Input, Label } from 'reactstrap';

// import images
import logo from '../../images/logo-footer.png';

class Footer extends Component {

  constructor(props) {
    super(props);
    this.state = {
        grid1 : [
            { title : "Home", link : "/" },
            { title : "Services", link : "#" },
            { title : "Contact Us", link : "/contact" },
            { title : "Privacy Policy", link : "/privacy-policy" },
            { title : " Terms of Services", link : "/terms" },
        ],
    };
  }

  render() {
    return (
      <React.Fragment>
        <footer className={this.props.isLight ? "footer bg-light" : "footer"}>
            <Container>
                <Row>
                    <Col lg="4" xs="12" className="mb-0 mb-md-4 pb-0 pb-md-2" name="footercolumn">
                    <Link href="/"><a className={this.props.isLight ? "logo-footer text-dark" : "logo-footer"} ><img src={logo} className="logo-img" /></a></Link>
                        <p className={ this.props.isLight ? "mt-4 text-muted" : "mt-4"}>Apprised Marketing is a full-stack digital marketing agency. We hand build websites and integrate performance-focused solutions to help launch, scale, and ignite businesses of all sizes and industries.</p>
                        <a className="text-white mt-3 mr-3" href="tel:7168170346"><i className="mdi mdi-phone" title="Facebook"></i> (716) 817-0346</a>
                        <br/>
                        <a className="text-white mt-3" href="mailto:hello@apprisedmarketing.com"><i className="mdi mdi-email" title="Facebook"></i> hello@apprisedmarketing.com</a>
                        <p className="text-white mt-3">9735 Main St Suite C1, Clarence, NY 14031, United States</p>
                        <ul className="list-unstyled social-icon social mb-0 mt-4">
                            <li className="list-inline-item mr-1"><a href="https://www.facebook.com/ApprisedMarketing" className="rounded"><i className="mdi mdi-facebook" title="Facebook"></i></a></li>
                            <li className="list-inline-item mr-1"><a href="https://www.instagram.com/apprised_marketing/" className="rounded"><i className="mdi mdi-instagram" title="Instagram"></i></a></li>
                            <li className="list-inline-item mr-1"><a href="https://twitter.com/ApprisedAgency" className="rounded"><i className="mdi mdi-twitter" title="Twitter"></i></a></li>
                        </ul>
                    </Col>

                    <Col lg="2" md="4" xs="12" className="mt-4 mt-sm-0 pt-2 pt-sm-0" name="footercolumn">
                        <p className={this.props.isLight ? "h4 text-dark footer-head" : "text-light footer-head"}>Quick Links</p>
                        <ul className="list-unstyled footer-list mt-4">
                            {
                                this.state.grid1.map((grid, key) =>
                                <li key={key}><Link href={grid.link}><a className={this.props.isLight ? "text-muted" : "text-foot"}><i className="mdi mdi-chevron-right mr-1"></i> {grid.title}</a></Link></li>
                                )
                            }
                        </ul>
                    </Col>

                    <Col lg="3" md="4" xs="12" className="mt-4 mt-sm-0 pt-2 pt-sm-0" name="footercolumn">
                    </Col>

                    <Col lg="3" md="4" xs="12" className="mt-4 mt-sm-0 pt-2 pt-sm-0" name="footercolumn">
                    </Col>
                </Row>
            </Container>
        </footer>
        <footer className="footer footer-bar">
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
