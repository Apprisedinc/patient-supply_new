import React, { Component } from 'react';

//Import Components
import Pricings from "./pricings";
import Modal from '../homepage/modal'; // modal

import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'

import AOS from 'aos';

class Pricing extends Component {
    state = {
        advantages: [
            { icon: "mdi-check", active: true, title: "Providing great work?", desc: "" },
            { icon: "mdi-check", active: true, title: "Loved by clients?", desc: "" },
            { icon: "mdi-close", active: false, title: "Expanding at a quick pace?", desc: "" },
        ],
        modal: false,
        aos: false,
    }
    constructor(props) {
        super(props);
        this.togglemodal.bind(this);
    }

    togglemodal = (e) => {
        e.preventDefault();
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
                {/* render section */}
                <Head>
                    <title>Our Pricing - Apprised Marketing</title>
                    <link rel='icon' href='/favicon.ico' />
                    <meta name="description" content="Our Pricing is very affordable for the value we offer.  We use our proven methods to generate your business with leads, consistently.  See some of our results to learn more about what we can offer." />
                </Head>
                <Nav />

                <Pricings pricings={this.state.pricings} action={this.togglemodal} />
                
                <Modal modal={this.state.modal} action={this.togglemodal} />
                <Footer />
            </React.Fragment>
        );
    }
}

export default Pricing;
