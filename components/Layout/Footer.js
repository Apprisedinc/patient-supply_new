import React, { Component } from 'react';
import Link from 'next/link'
import { Container, Row, Col, Form, Input, Label } from 'reactstrap';

// import images
import logo from '../../images/new-homepage/logo.png';

class Footer extends Component {

    constructor(props) {
        super(props);
        this.state = {
            grid1: [
                { title: "Home", link: "/" },
                { title: "How", link: "/conversion-driven-website" },
                { title: "Who", link: "/portfolio" },
                { title: "Blueprint", link: "/blueprint" },
                { title: "Contact Us", link: "/contact" },
                { title: "Privacy Policy", link: "/privacy-policy" },
                { title: " Terms of Services", link: "/terms" },
            ],
        };
    }

    render() {
        return (
            <React.Fragment>
                <footer className={this.props.isLight ? "footer bg-light" : "footer apprised-footer"}>
                    <Container>
                        <Row>
                            <Col lg="5" xs="12" className="mb-0 mb-md-4 pb-0 pb-md-2" name="footercolumn">
                                <Link href="/"><a className={this.props.isLight ? "logo-footer text-dark" : "logo-footer"} ><img src={logo} className="logo-img" /></a></Link>
                                <p className={this.props.isLight ? "mt-4" : "mt-4 text-white"}>Apprised Marketing is a full-stack digital marketing agency. We hand build websites and integrate performance-focused solutions to help launch, scale, and ignite businesses of all sizes and industries.</p>
                                <div><a className="text-white mt-3" href="mailto:hello@apprisedmarketing.com"><i className="mdi mdi-email mr-2 mdi-24px" title="Facebook"></i> hello@apprisedmarketing.com</a></div>
                                <div><a className="text-white mt-3 mr-3" href="tel:7168170346"><i className="mdi mdi-phone mr-2 mdi-24px" title="Facebook"></i> (716) 817-0346</a></div>
                                <p className="text-white mt-3">9735 Main St Suite C1, Clarence, NY 14031, United States</p>
                            </Col>

                            <Col lg="7" xs="12" className="mt-4 mt-sm-0 pt-2 pt-sm-0" name="footercolumn">
                                <ul className="list-unstyled footer-list mt-5 row">
                                    {
                                        this.state.grid1.map((grid, key) =>
                                            <li key={key} className="col-lg-4 mt-3 text-uppercase"><Link href={grid.link}><a className={this.props.isLight ? "text-white" : "text-white"}>{grid.title}</a></Link></li>
                                        )
                                    }
                                    <ul className="list-unstyled col-lg-4 social-icon social mb-0 mt-3">
                                        <li className="list-inline-item mr-1"><a href="https://www.facebook.com/ApprisedMarketing" className="text-white"><i className="mdi mdi-facebook" title="Facebook"></i></a></li>
                                        <li className="list-inline-item mr-1"><a href="https://www.instagram.com/apprised_marketing/" className=" text-white"><i className="mdi mdi-instagram" title="Instagram"></i></a></li>
                                        <li className="list-inline-item mr-1"><a href="https://twitter.com/ApprisedAgency" className=" text-white"><i className="mdi mdi-twitter" title="Twitter"></i></a></li>
                                    </ul>

                                </ul>
                            </Col>

                        </Row>
                    </Container>
                </footer>
                <footer className="footer footer-bar apprised-footer">
                    <Container className="text-center">
                        <Row className="align-items-center">
                            <Col sm="6">
                                <div className="text-sm-left">
                                    <p className="mb-0">© {new Date().getFullYear()} <Link href="/" ><a className="text-white">Apprised Marketing</a></Link>.</p>
                                </div>
                            </Col>

                        </Row>
                    </Container>
                    <script src="https://answerly.cloud/fn.js?company=apprised" defer></script>


                </footer>
            </React.Fragment>
        );
    }
}

export default Footer;
