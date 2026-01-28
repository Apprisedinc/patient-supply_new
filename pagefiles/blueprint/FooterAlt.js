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
        <footer className="footer footer-bar footer-alt">
            <Container className="text-center">
                <Row className="align-items-center">
                    <Col lg="4">
                        <div className="text-sm-left">
                            <p className="mb-0">© 2021 <Link href="/" ><a className="text-white">Apprised Marketing</a></Link>.</p>
                        </div>
                    </Col>
                    <Col lg="8">
                    </Col>

                </Row>
            </Container>
        </footer>
        <div className="bg-black">
            <p className="py-3 mb-0  text-white text-center">This site is not a part of the Facebook website or Facebook Inc. Additionally, This site is NOT endorsed by Facebook in any way. FACEBOOK is a trademark of FACEBOOK, Inc.</p>
        </div>

      </React.Fragment>
    );
  }
}

export default Footer;
