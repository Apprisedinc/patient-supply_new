// React Basic and Bootstrap
import React, { Component, Suspense } from 'react';
import { Container, Row, Col } from 'reactstrap';
import { ParallaxProvider } from 'react-scroll-parallax';

// Feature Images
import siteImg from '../../images/portfolio/site.jpg';
import pen from '../../images/icon/pen.svg';
import video from '../../images/icon/video.svg';
import intellectual from '../../images/icon/intellectual.svg';

// Import Generic Components
import Feature from '../../components/Shared/Feature';
import Section from "./section";
import Cta from './Cta';
import KeyFeature from "./featured-jobs";
import Types from "./types";
import Features from "./features";
import Portfolio from "./portfoliotag";
import Pricing from "./Pricing";
import Testimonial from "../homepage/Testimonial";
import ContactForm from "../homepage/ContactForm";
import Modal from "../homepage/modal"; // modal
import KeyFeatureBox from "./key-feature-box";

import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'


class IndexAgency extends Component {

    componentDidMount() {
        document.body.classList = "";
    }


    constructor(props) {
        super(props);
        this.state = {
            modal: false,
        }
        this.togglemodal.bind(this);
    }

    togglemodal = () => {
        this.setState(prevState => ({
            modal: !prevState.modal
        }));
    }

    render() {

        const featureArray = [
            { id: 1, title: "Design & Development", description: "Nisi aenean vulputate eleifend tellus vitae eleifend enim a eleifend Aliquam aenean elementum semper.", imgUrl: pen },
            { id: 2, title: "Management & Marketing", description: "Allegedly, a Latin scholar established the origin of the text established by compiling unusual word.", imgUrl: video },
            { id: 3, title: "Stratagy & Research", description: "It seems that only fragments of the original text remain in the Lorem the original Ipsum texts used today.", imgUrl: intellectual },
        ];

        const featureArray2 = [
            { icon: "mdi-responsive", title: "CMS Support" },
            { icon: "mdi-internet-explorer", title: "Custom Features" },
            { icon: "mdi-cryengine", title: "Building Great Websites", h2: true },
            { icon: "mdi-sass", title: "Top Grade Hosting" },
            { icon: "mdi-check-decagram", title: "Professionally Written Content" },
            { icon: "mdi-vector-bezier", title: "24/7 Support" },
        ];

        return (

            <React.Fragment>
                <Head>
                    <title>Website Design & Development Clarence, NY | Website Development & Web Design Services, Clarence, NY</title>
                    <meta name="description" content="Apprised Marketing offers full stack website design and development, taking your business website from an idea to production. Get in touch today for website design!" />
                    <link rel='icon' href='/favicon.ico' />
                </Head>

                <Nav />
                <ParallaxProvider>
                    {/* Home Section */}
                    <Section />

                    {/* Feature */}
                    <section className="section bg-light" id="info">
                        <Container className="">
                            <Row className="align-items-center">
                                <Col lg={{ size: 7, order: 1 }} md={{ size: 6, order: 1 }} xs={{ order: 2 }} className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                                    <div className="section-title ml-lg-3">
                                        <h1 className="h4 title mb-4">Industry Leading Website Design & Development</h1>
                                        <p className="text-muted">Over the past several years, having a good website has become critical to the success of all kinds of companies from small businesses to multinational corporations. Regardless of your product, services, or goals, your business can only foster growth when you’re expanding your customer base — and the Internet is the best medium to use for growth. Our experienced, dedicated and marketing savvy team at Apprised Marketing offers mobile friendly and easily scalable websites. We provide only the best web design and development services regardless of the size or scope of project. We love what we do and it shows in our work. We work on every detail of your website to provide creative solutions that achieve your business goals.</p>
                                        <a href="#" onClick={this.togglemodal} className="btn btn-primary mt-4">Get Started</a>

                                    </div>
                                </Col>
                                <Col lg={{ size: 5, order: 2 }} md={{ size: 6, order: 2 }} xs={{ order: 1 }} md="6">
                                    <div className="website-screen" id="websitescreen" style={{ backgroundImage: `url(${siteImg})` }} />
                                </Col>

                            </Row>
                        </Container>
                    </section>

                    <section className="section">
                        <Features />
                        <Container className="mt-3 pt-3"><Row>
                            <KeyFeatureBox keyfeatures={featureArray2} /></Row>
                        </Container>
                    </section>
                    <Portfolio />
                    <Cta action={this.togglemodal} />
                    <section className="section">
                        <Types action={this.togglemodal} />
                    </section>
                    {/*       <section className="section bg-light">
                <Container>
                    <Feature featureArray = {featureArray} isCenter = {true} />
                </Container>
                </section> */ }
                    <Modal modal={this.state.modal} action={this.togglemodal} />
                    <Testimonial />
                    <KeyFeature />
                    {/* Cta */}
                    {/* KeyFeature */}

                    <div className="position-relative">
                        <div className="shape overflow-hidden text-light">
                            <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
                            </svg>
                        </div>
                    </div>

                    {/* Testi */}
                    {/* Testi */}
                    <ContactForm />
                    {/* Testi */}
                    <div className="position-relative">
                        <div className="shape overflow-hidden text-footer">
                            <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
                            </svg>
                        </div>
                    </div></ParallaxProvider>
                <Footer />

            </React.Fragment>
        );
    }
}

export default IndexAgency;
