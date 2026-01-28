// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container } from 'reactstrap';

// Import images
import user from '../../images/icon/user.svg';
import calendar from '../../images/icon/calendar.svg';
import sandClock from '../../images/icon/sand-clock.svg';

// Import Generic Components
import Section from "./section";
import SectionTitle from "../../components/Shared/section-title";
import Partners from '../../components/Shared/Partners';
import Feature from './FeatureMore';
import Start from './Start';
import Testimonial from '../homepage/Testimonial';
import ContactForm from '../homepage/ContactForm';
import Pricing from './Pricing';
import Modal from "../homepage/modal"; // modal
import ContactUs from "../homepage/ContactForm";

import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'

class Index extends Component {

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


    componentDidMount() {

        document.body.classList = "";

        var featureBox = document.getElementsByClassName("features");
        for (var i = 0; i < featureBox.length; i++) {
            featureBox[i].classList.remove("mt-5");
        }

        var sectionTitles = document.getElementsByName("maintitle");
        sectionTitles[0].classList.remove("mb-4");
        sectionTitles[0].classList.remove("pb-2");
        sectionTitles[0].classList.add("mb-60");

    }



    render() {

        const featureArray = [
            { id: 1, title: "Google Search Ads", link: "#search", description: "With billions of daily searches on Google, you can use search ads to make sure potential customers notice your brand, consider your offerings, and take action.", imgUrl: user },
            { id: 2, title: "Google Shopping Ads", link: "#shopping", description: "We’ll set up & manage your Google Display ad campaigns so they target the perfect audience & websites on the web to drive you the best results over time.", imgUrl: calendar },
            { id: 3, title: "Google Display Ads", link: "#display", description: "The Google Display Network can help you reach people while they’re browsing their favorite websites or using mobile devices and apps.", imgUrl: sandClock },
        ];

        return (
            <React.Fragment>
                <Head>
                    <title>PPC Services Clarence, NY | Pay-Per-Click Advertising (PPC), Clarence, NY</title>
                    <meta name="description" content="Using PPC techniques, we’ve discovered the best ways convert paid traffic to high paying customers! Contact us for Pay-Per-Click Services!" />
                    <link rel='icon' href='/favicon.ico' />
                </Head>

                <Nav />

                {/* section */}
                <Section action={this.togglemodal} />



                {/* Feature */}
                <section className="section">
                    <Container>
                        <SectionTitle title="Get More Customers with Google Ads." desc="From only Google Search Ads to an Integrated Shopping, Display, & Remarketing Campaign, our Google PPC Ads Management Team of hard working professionals will help you run a successful ad campaign and make the most of your budget." />

                        <Feature featureArray={featureArray} isCenter={false} />
                    </Container>
                </section>
                {/* Start */}
                <Start action={this.togglemodal} />

                {/* Client */}
                <Testimonial hideDivider={true} />
                {/*                     <Pricing action={this.togglemodal} />
 */}                    <Modal modal={this.state.modal} action={this.togglemodal} />
                <ContactUs />
                <Footer />

            </React.Fragment>
        );
    }
}

export default Index;
