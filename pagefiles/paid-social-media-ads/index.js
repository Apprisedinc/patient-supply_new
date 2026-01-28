import React, { Component } from 'react';
import { Container } from "reactstrap";

//Import Components
import Section from "./section";
import Partners from "../../components/Shared/Partners";
import Feature from "../../components/Shared/Feature";
import FeatureDescription from "./feature-description";
import CTA from "./cta";
import Pricings from "./pricings";
import Features from "./Feature";
import KeyFeatures from "./KeyFeature";
import Testimonial from '../homepage/Testimonial';
import ContactUs from '../homepage/ContactForm';
import { ParallaxProvider } from 'react-scroll-parallax';
import Modal from '../homepage/modal'; // modal

import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'

//Import Images
import user from "../../images/icon/stairs.svg";
import calendar from "../../images/icon/marketing.svg";
import sandclock from "../../images/icon/Email.svg";
import classic02 from '../../images/Social-ads/facebook-ads.png';

class SocialAds extends Component {
    state = {
        features: [
            { imgUrl: user, title: "Build brand awareness", description: "Social media advertisements allow you to increase your brand awareness and product awareness by reaching audiences that may not have seen your post otherwise." },
            { imgUrl: calendar, title: "Boost engagement on your page", description: "With Facebook’s new algorithms users only see ~2% of branded posts in their news feed. Paid ads allows you to reach people that you couldn't reach organically." },
            { imgUrl: sandclock, title: "Generate new leads", description: "Paid social media ads are more likely to generate new leads by using a clickable CTA button within the ad, encouraging a user to ‘Buy Now’, ‘Register’ or ‘Start a Free Trial’" },
        ],
        advantages: [
            { icon: "mdi-comment-check-outline", title: "Reach the audience that matters", desc: "Facebook has more data on the demographics, interests, activities, and shopping of users than any other site in the world, which allows you to reach the people most likely to be interested in your products or services." },
            { icon: "mdi-chart-areaspline", title: "Get the most from your budget", desc: "We use well designed ads, CTA’s, advanced targeting options, and various tools to constantly improve your campaign’s efficiency and generate the best results for your business." },
        ],
        advantages2: [
            { icon: "mdi-security", title: "Get the best engagement", desc: "Instagram has the highest engagement amongst all the social media platforms which provides great opportunity for you to reach your target audience." },
            { icon: "mdi-clock-check-outline", title: "Advanced targeting options", desc: "Instagram offers the same robust targeting options as Facebook, which are considered the most advanced and targeted advertising targeting options available online." },
        ],
        modal: false,
    }
    constructor(props) {
        super(props);
        this.togglemodal.bind(this);
    }

    togglemodal = () => {
        this.setState(prevState => ({
            modal: !prevState.modal
        }));
    }

    componentDidMount() {
        document.body.classList = "";

        var featurebox = document.getElementsByName("featurebox");
        for (var i = 0; i < featurebox.length; i++) {
            if (i !== 0) {
                featurebox[i].classList.add("mt-5");
                featurebox[i].classList.add("mt-sm-0");
            }
        }
    }


    render() {
        return (
            <React.Fragment>
                {/* render section */}
                <Head>
                    <title>Social Media Management | Apprised Marketing | Internet Marketing Services Clarence, NY</title>
                    <meta name="description" content="Don’t wait for clients to find you.  Meet them where they are on the worldwide network of over 1 billion users and growing.  Give us a call for paid social media & internet marketing solutions!" />
                    <link rel='icon' href='/favicon.ico' />
                </Head>
                <ParallaxProvider>
                    <Nav />

                    <Section action={this.togglemodal} />
                    <div className="position-relative">
                        <div className="shape overflow-hidden text-light">
                            <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
                            </svg>
                        </div>
                    </div>

                    {/* Feature */}
                    <Features />

                    <section className="section overflow-hidden">

                        {/* Render Feature Description */}
                        <FeatureDescription action={this.togglemodal} image1={classic02} image2={classic02} testimonials={this.state.testimonials} advantages={this.state.advantages} advantages2={this.state.advantages2} />
                    </section>
                    <section className="section bg-light">
                        <Container className="">
                            {/* feature box */}
                            <Feature featureArray={this.state.features} isCenter={true} />
                        </Container>
                    </section>
                    <Testimonial />
                    <section className="section">
                        {/* Render CTA */}
                        <CTA action={this.togglemodal} />
                    </section>
                    <KeyFeatures />
                    {/*                     <Pricings pricings={this.state.pricings} action={this.togglemodal} />
 */}                    <ContactUs />
                    <Modal modal={this.state.modal} action={this.togglemodal} />
                    <Footer />

                </ParallaxProvider>
            </React.Fragment>
        );
    }
}

export default SocialAds;
