import React, { Component } from 'react';
import { Container } from "reactstrap";

//Import AOS animation
import AOS from 'aos';

//Import Components
import Section from "./section";
import Features from "./features";
import Process from "./process";
import ModalVideoSection from "./modal-video";
import Shape from "./shape";
import Testimonials from "../homepage/Testimonial";
import Price from "./price";
import ContactUs from "../homepage/ContactForm";
import Faqs from './Faqs';
import HowItWorks from './HowItWorks';

import Modal from '../homepage/modal2'; // modal

import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'

class SaasOnepage extends Component {
  constructor(props, context) {
    super(props, context);
    //Initilize Aos Animation

    this.state = {
      modal: false,
      aos: false,
    }
    this.togglemodal.bind(this);
  }

  togglemodal = (e) => {
    e.preventDefault();
    this.setState(prevState => ({
      modal: !prevState.modal
    }));
  }
  componentDidMount() {
    //Refresh Aos Animation whenever components will render
    if (!this.state.aos) {
      AOS.init();
      this.setState({
        aos: true
      });

    }
    AOS.refresh();

    document.body.classList = "";

  }

  render() {
    return (
      <React.Fragment>
        <Head>
          <title>SEO Services Clarence, NY | Search Engine Optimization & Organic Traffic, Clarence, NY</title>
          <meta name="description" content="Using the presence of organic SEO techniques, we’ve helped hundreds of businesses turn new leads into lifetime customers on Google. Contact us for SEO Services!" />
          <link rel='icon' href='/favicon.ico' />
          <script type="application/ld+json" dangerouslySetInnerHTML={{
            __html: `
                    {
                      "@context": "https://schema.org",
                      "@type": "FAQPage",
                      "mainEntity": [{
                        "@type": "Question",
                        "name": "How Do I Know If My company qualifies for your SEO services?",
                        "acceptedAnswer": {
                          "@type": "Answer",
                          "text": "You can simply make an inquiry and we will analyze the current situation of your business or company and assess whether it fits with the kind of businesses we are experienced working with."
                        }
                      },{
                        "@type": "Question",
                        "name": "What happens when I send a request?",
                        "acceptedAnswer": {
                          "@type": "Answer",
                          "text": "As soon as we can, we will take a look at your request, analyze and assess your business and if you qualify to be our client, we will contact you for the next steps."
                        }
                      },{
                        "@type": "Question",
                        "name": "Will I be able to evaluate the results?",
                        "acceptedAnswer": {
                          "@type": "Answer",
                          "text": "You will get detailed reports and updates on the campaign and you'll be able to discuss results with the members of our qualified team."
                        }
                      },{
                        "@type": "Question",
                        "name": "How Can I See How My Site Is Currently Ranking?",
                        "acceptedAnswer": {
                          "@type": "Answer",
                          "text": "Contact us now and we will give you a detailed report of your website before getting started."
                        }
                      }]
                    }
                  `}} />

        </Head>

        <Nav />

        {/* section */}
        <Section />



        {/* features */}
        <Features />
        <HowItWorks action={this.togglemodal} />
        <section className="section pt-0" id="process">


          {/* process */}
          <Process action={this.togglemodal} />

          {/* process */}


        </section>

        <Testimonials />

        <Modal modal={this.state.modal} action={this.togglemodal} />
        <Faqs />

        {/* team members */}

        <ContactUs />
        <Footer />

      </React.Fragment>
    );
  }
}

export default SaasOnepage;
