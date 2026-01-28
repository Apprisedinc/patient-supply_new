// React Basic and Bootstrap
import React, { Component } from 'react';

// import generic componenets
import Section from "./section";
import Features from './Features';
import Counter from './Counter';
import Testimonial from '../homepage/Testimonial';
import ContactForm from '../homepage/ContactForm';
import Trial from "./trial";
import Pricing from "./Pricing";
import Portfolios from "./portfolios";
import Modal from '../homepage/modal'; // modal

import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'


class Index extends Component {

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

        return (
            <React.Fragment>
                <Head>
                    <title>Content Creation Services | Apprised Marketing</title>
                    <meta name="description" content="What good is a marketing plan without an effective way to create content when needed?" />
                    <link rel='icon' href='/favicon.ico' />
                </Head>

                <Nav />

                {/* Hero Start */}
                <Section />
                <Counter action={this.togglemodal} />

                {/* Counter */}
                <Portfolios action={this.togglemodal} />
                {/* Feature */}
                <Features />

                {/* Testimonial */}
                <Testimonial />
                <section className="pt-0 section" >
                    <Trial action={this.togglemodal} />
                </section>
                {/*                 <Pricing action={this.togglemodal} />
 */}                <Modal modal={this.state.modal} action={this.togglemodal} />
                <ContactForm />
                <Footer />

            </React.Fragment>
        );
    }
}

export default Index;
