// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col, Alert, Form, FormGroup, Input, Label, Button } from 'reactstrap';

//Import components
import PageBreadcrumb from "../../components/Shared/page-breadcrumb";
import ContactForm from '../../pagefiles/homepage/ContactForm';
import CounterBox from "../../pagefiles/case-studies/counter-box";
import SectionTitle from "../../components/Shared/section-title";

import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'




//Import Images
import singleImg from "../../images/work/buffalos-best-flooring-back.jpg";


// Client Images

import laptop from '../../images/work/laptop.png';
import mobile from '../../images/work/phone.png';
import desktopimg from '../../images/screens/buffalosbestflooring.jpg';
import mobileimg from '../../images/screens/buffalosbestflooring-mobile.jpg';

import AOS from 'aos';

class PageWorkDetail extends Component {
    constructor(props) {
        super(props);
        const caseData = props.caseData || {};
        
        // Create counters array
        const counters = [
            { id: 1, type: caseData.bluetext1 || "", title: caseData.text1 || "", end: caseData.number1 || 0, postFix: caseData.symbol1 || "", desc: "", icon: caseData.icon1 || "" },
            { id: 2, type: caseData.bluetext2 || "", title: caseData.text2 || "", end: caseData.number2 || 0, postFix: caseData.symbol2 || "", desc: "", icon: caseData.icon2 || "" },
            { id: 3, type: caseData.bluetext3 || "", title: caseData.text3 || "", end: caseData.number3 || 0, postFix: caseData.symbol3 || "", desc: "", icon: caseData.icon3 || "" },
        ];
        
        this.state = {
            pathItems: [
                //id must required
                { id: 1, name: "Home", link: "/" },
                { id: 2, name: "Case Studies", link: "/case-studies" },
                { id: 3, name: caseData.title || "Case Study" },
            ],
            counters: counters,
            aos: false,
            Contactvisible: false
        }
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    handleSubmit(event) {
        event.preventDefault();
        this.setState({ Contactvisible: true });
    }


    componentDidMount() {
        document.body.classList = "";
        window.myprops = this.props;

        if (!this.state.aos) {
            AOS.init({
                anchorPlacement: 'top-bottom',
                mirror: true,
                throttleDelay: 0
            });
            this.setState({
                aos: true
            });

        }
        AOS.refresh();


    }

    render() {

        return (
            <React.Fragment>
                {/* breadcrumb */}
                <Head>
                    <title>Case Studies - Apprised Marketing</title>
                    <link rel='icon' href='/favicon.ico' />
                </Head>

                <Nav />
                {/* Work  */}
                <section className="section pb-0 ">
                </section>
                <section className="bg-half bg-half-100 d-table w-100" style={this.props.caseData.bgimg && { backgroundImage: "url(/" + this.props.caseData.bgimg.replace(/\\/g, '/') + ")" }}>
                    <div className="bg-overlay bg-overlay-gradient-2"></div>
                    <Container>


                        <Row>
                            <Col xs="12">
                                <div className="title-heading text-center mt-0">
                                    <h1 className="display-4 text-white mb-3">{this.props.caseData.title} </h1>
                                    <p className="para-desc mx-auto text-white">{this.props.caseData.longdesc}</p>
                                    <Row className="justify-content-center" id="counter">
                                        <CounterBox counters={this.state.counters} />
                                    </Row>
                                    <div className="mt-4 pt-2">
                                        <a href="#info" className="btn btn-primary mr-2"><i className="mdi mdi-arrow-down mr-1"></i>Learn how</a>
                                        {(this.props.caseData.website || (this.props.caseData.useCustomReadMoreLink && this.props.caseData.customReadMoreUrl)) && (
                                          <a href={this.props.caseData.website || this.props.caseData.customReadMoreUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">Visit Website</a>
                                        )}
                                    </div>

                                </div>
                            </Col>
                        </Row>
                    </Container>

                </section>
                <div className="position-relative">
                    <div className="shape overflow-hidden text-white">
                        <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
                        </svg>
                    </div>
                </div>

                <section id="info" className="section pt-5">

                    <Container>
                        <Row className="justify-content-center">
                            {this.props.caseData.problem && <Col md={6} className="pt-2">
                                <div className="rounded p-4">
                                    <div className="h2">Problem:</div>
                                    <p className="text-muted font-italic mb-0">{this.props.caseData.problem}</p>
                                </div>

                            </Col>}
                            {this.props.caseData.solution && <Col md={6} className="pt-2">
                                <div className="bg-primary  rounded p-4">
                                    <div className="h2 text-white">Our Solution:</div>
                                    <p className="text-white font-italic mb-0">{this.props.caseData.solution}</p>
                                </div>
                            </Col>}
                        </Row>

                        <Row>
                            <Col md={4} className="mt-4 pt-2 px-0">
                                <div className="work-details how-we-did-it rounded bg-light p-3">
                                    <h5 className="title border-bottom pb-3 mb-3">How We Did It:</h5>
                                    <ul className="list-unstyled feature-list text-muted mt-4">
                                        {this.props.caseData.service1 && <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>{this.props.caseData.service1}</li>}
                                        {this.props.caseData.service2 && <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>{this.props.caseData.service2}</li>}
                                        {this.props.caseData.service3 && <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>{this.props.caseData.service3}</li>}
                                        {this.props.caseData.service4 && <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>{this.props.caseData.service4}</li>}
                                        {this.props.caseData.service5 && <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>{this.props.caseData.service5}</li>}
                                        {this.props.caseData.service6 && <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>{this.props.caseData.service6}</li>}
                                        {this.props.caseData.service7 && <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>{this.props.caseData.service7}</li>}
                                        {this.props.caseData.service8 && <li><i className="mdi mdi-checkbox-marked-circle text-success mdi-18px h5 mr-2"></i>{this.props.caseData.service8}</li>}
                                    </ul>
                                </div>
                            </Col>

                            <Col md={8} className="mt-3 pt-2 px-0 slick-active">
                                {(this.props.caseData.video1 && this.props.caseData.video1 !== "" && this.props.caseData.video1 !== null) ? (
                                    <video className="work-video" loop="loop" muted={true} poster={this.props.caseData.videoimg} autoPlay="autoplay">
                                        <source src={"/" + this.props.caseData.video1.replace(/\\/g, '/')} type="video/mp4" />
                                        {this.props.caseData.video2 && <source src={"/" + this.props.caseData.video2.replace(/\\/g, '/')} type="video/webm" />}
                                        Video not playing? <a href={"/" + this.props.caseData.video1.replace(/\\/g, '/')}>Download file</a> instead.
                                    </video>
                                ) : (
                                    this.props.caseData.fullpagedesktop && this.props.caseData.fullpagedesktop !== "" && (
                                        <img 
                                            src={"/" + this.props.caseData.fullpagedesktop.replace(/\\/g, '/')} 
                                            alt={this.props.caseData.title}
                                            className="img-fluid rounded shadow"
                                            style={{ width: '100%', height: 'auto' }}
                                            data-aos="fade-up" 
                                            data-aos-duration="800" 
                                            data-aos-delay="100"
                                            onError={(e) => { e.target.style.display = 'none'; }}
                                        />
                                    )
                                )}
                            </Col>

                            <Col md={12} className="mt-4 pt-2">
                                <Row>
                                    <Col md={8} className="mt-4 pt-2">
                                        <div className="work-details  rounded bg-light p-4">
                                            <h5 className="title border-bottom pb-3 mb-3">Project Info :</h5>
                                            <dl className="row mb-0">
                                                <dt className="col-md-4 col-5">Client :</dt>
                                                <dd className="col-md-8 col-7 text-muted">{this.props.caseData.title}</dd>

                                                <dt className="col-md-4 col-5">Category :</dt>
                                                <dd className="col-md-8 col-7 text-muted">{this.props.caseData.category}</dd>

                                                <dt className="col-md-4 col-5">Website :</dt>
                                                <dd className="col-md-8 col-7 text-muted">{this.props.caseData.website}</dd>

                                                <dt className="col-md-4 col-5">Location :</dt>
                                                <dd className="col-md-8 col-7 text-muted">{this.props.caseData.location}</dd>
                                            </dl>
                                        </div>
                                    </Col>

                                    <Col md={4} className="mt-4 pt-2">
                                        {this.props.caseData.screen1 && <img src={"/" + this.props.caseData.screen1.replace(/\\/g, '/')} className="img-fluid rounded" alt="" onError={(e) => { e.target.style.display = 'none'; }} />}
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md={4} className="mt-4 pt-2">
                                        {this.props.caseData.screen2 && <img src={"/" + this.props.caseData.screen2.replace(/\\/g, '/')} className="img-fluid rounded" alt="" onError={(e) => { e.target.style.display = 'none'; }} />}
                                    </Col>

                                    <Col md={4} className="mt-4 pt-2">
                                        {this.props.caseData.screen3 && <img src={"/" + this.props.caseData.screen3.replace(/\\/g, '/')} className="img-fluid rounded" alt="" onError={(e) => { e.target.style.display = 'none'; }} />}
                                    </Col>
                                    <Col md={4} className="mt-4 pt-2">
                                        {this.props.caseData.screen4 && <img src={"/" + this.props.caseData.screen4.replace(/\\/g, '/')} className="img-fluid rounded" alt="" onError={(e) => { e.target.style.display = 'none'; }} />}
                                    </Col>
                                </Row>


                            </Col>
                            <Col lg="12" xs="12" className="mt-4">
                                <div className="bg-light rounded position-relative overflow-hidden m-2">
                                    <Row className="align-items-center">
                                        <Col lg="4" md="4" className="bg-secondary case-logo">
                                            {this.props.caseData.logowhite && <img src={"/" + this.props.caseData.logowhite.replace(/\\/g, '/')} className="img-fluid" alt="" onError={(e) => { e.target.style.display = 'none'; }} />}
                                        </Col>

                                        <Col lg="8" md="8" className="mt-2 mt-sm-0">
                                            <div className="customer-testi p-4">
                                                <h6 className="text-primary font-weight-bold">{this.props.caseData.client}<small className="text-muted d-block">{this.props.caseData.clientposition}</small></h6>
                                                <ul className="list-unstyled mb-0">
                                                    <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                    <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                    <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                    <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                    <li className="list-inline-item"><i className="mdi mdi-star text-warning"></i></li>
                                                </ul>
                                                <p className="text-muted h6 mb-0 font-italic">{this.props.caseData.feedback}</p>
                                            </div>
                                        </Col>
                                    </Row>
                                </div>
                            </Col>

                        </Row>
                    </Container>
                </section>
                <ContactForm />
                <Footer />

            </React.Fragment>
        );
    }
}

PageWorkDetail.getInitialProps = async ctx => {
    // Grab user _id from auth cookie
    const { url } = ctx.query;

    try {
        // Construct the URL properly - use request host if available, otherwise use relative URL
        let apiUrl = `/api/cs/url/${url}`;
        if (ctx.req) {
            // Server-side: construct from request
            const protocol = ctx.req.headers['x-forwarded-proto'] || (ctx.req.connection.encrypted ? 'https' : 'http');
            const host = ctx.req.headers.host;
            apiUrl = `${protocol}://${host}/api/cs/url/${url}`;
        } else if (typeof window !== 'undefined') {
            // Client-side: use current origin
            apiUrl = `${window.location.origin}/api/cs/url/${url}`;
        } else if (process.env.HOST) {
            // Fallback to env variable if set
            apiUrl = process.env.HOST + `/api/cs/url/${url}`;
        }
        
        // Ask for user data from profile API
        const response = await fetch(apiUrl, {
        });

        if (response.ok) {
            // Insert profile data into props
            const props = await response.json();
            return props;
        } else {
            // Return empty caseData if not found to prevent crashes
            return { caseData: {} };
        }
    } catch (err) {
        console.error("Error fetching case study:", err);
        // Return empty caseData on error to prevent crashes
        return { caseData: {} };
    }
};

export default PageWorkDetail;
