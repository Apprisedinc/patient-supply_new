// React Basic and Bootstrap
import React, { Component } from 'react';
import { Row, Col, Container } from 'reactstrap';
import Link from 'next/link';

//Import Components
import SectionTitle from "../../components/Shared/section-title";

// Import images;
import pen from '../../images/icon/marketing.svg';
import video from '../../images/icon/computer.svg';
import intellectual from '../../images/icon/intellectual.svg';
import user from '../../images/icon/chat.svg';
import calendar from '../../images/icon/calendar.svg';
import sandClock from '../../images/icon/online-payment.svg';
import assets1 from '../../images/conversion/assets-1.svg';
import assets2 from '../../images/conversion/assets-2.svg';
import assets3 from '../../images/conversion/assets-3.svg';
import assets4 from '../../images/conversion/assets-4.svg';
import assets5 from '../../images/conversion/assets-5.svg';
import assets6 from '../../images/conversion/assets-6.svg';
import assets7 from '../../images/conversion/assets-7.svg';
import assets8 from '../../images/conversion/assets-8.svg';

class Features extends Component {




    constructor(props) {
        super(props);
        this.state = {
            features : [
                { id : 1, imgUrl : assets1, title : "Conversion Focused Content", description : "Written specifically for carpet cleaning and fully customizable to your business", color: "#00F0B5" },
                { id : 2, imgUrl : assets2, title : "Conversion Optimized Website Design", description : "Not just a beautiful website, but a website optimised for conversions", color: "#EF2A82" },
                { id : 3, imgUrl : assets3, title : "Lead Magnets", description : "Capture email address from visitors to your website before they leave and never return", color: "#F67110" },
                { id : 4, imgUrl : assets4, title : "Automated Follow Up Sequences", description : "Convert visitors into clients after they leave your website through automated email campaigns", color: "#F6C310" },
                { id : 5, imgUrl : assets5, title : "Facebook + Google Retargeting", description : "Show ads to your website visitors on Facebook", color: "#F67110" },
                { id : 6, imgUrl : assets6, title : "Landing Page Templates", description : "Get a higher ROI on your Google Adwords advertising", color: "#00F0B5" },
                { id : 7, imgUrl : assets7, title : "Sales Funnel", description : "Prewritten service content optimised for Google and conversions", color: "#F6C310" },
                { id : 8, imgUrl : assets8, title : "Funnel Builder Website", description : "SEO optimized suburb pages. Be found in Google for the suburbs you service", color: "#EF2A82" },
            ]
        }
    }

    render() {
        return (
            <React.Fragment>
                <section className="section" id="assets">
                    <Container fluid={true} className='px-lg-5'>
                        {/* section title */}
                        <Row>
                          <Col lg={{size: "6", offset: 3}} md={{size: "10", offset: 1}}>
                            <div className="section-title text-center">
                              <p className="h6 text-primary text-uppercase mb-4">WHAT YOU GET OUT OF THE BOX WITH A CONVERION DRIVEN WEBSITE</p>
                              <p className="h1 text-white mb-4">THE CONVERSION DRIVEN WEBSITE ASSETS</p>
                            </div>

                          </Col>
                        </Row>
                        <Row className='all-assets'>
                            {this.state.features.map((feat, i) => {
                                return  <Col lg="3" md="6" xs="12" className="p-md-3" key={i} name="featurebox" >
                                <div className="course-feature position-relative d-block overflow-hidden p-3  p-md-4 pt-5 pb-md-5" style={{margin: "0"}} data-aos="zoom-in" data-aos-duration="1000" data-aos-delay={i*100}>
                                    <p className="h4 mt-3 title " style={{"color": feat.color}}>{feat.title}</p>
                                    <p className="desc">{feat.description}</p>
                                    <img src={feat.imgUrl} className="full-img" height="300" alt="" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="100"/>
                                </div>
                              </Col>
                            })
                            }
                        </Row>
                        <Row>
                          <Col lg={{size: "6", offset: 3}} md={{size: "10", offset: 1}}>
                            <div className="mt-3  text-center">
                                <Link href="/marketing-assessment"><a className="btn btn-primary ">Get Started</a></Link>
                            </div>
                          </Col>
                        </Row>

                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Features;
