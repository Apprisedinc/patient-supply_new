// React Basic and Bootstrap
import React, { Component } from 'react';

// import generic componenets
import Section from "./section";
import Features from './Features';
import Counter from './Counter';
import Work from './Work';
import Testimonial from './Testi';
import KeyFeature from './KeyFeature';
import ContactForm  from './ContactForm';
import Trial from "./trial";
import Pricing from "./Pricing";
import Portfolios from "./portfolios";
import Modal from './modal';

import Head from 'next/head'
import Nav from './NavbarPage'
import Footer from '../../components/Layout/Footer'
 

class Index extends Component {

    componentDidMount() {
        document.body.classList = "";
        window.addEventListener("scroll", this.scrollNavigation, true);
      }

       // Make sure to remove the DOM listener when the component is unmounted.
     componentWillUnmount() {
        window.removeEventListener("scroll", this.scrollNavigation, true);
     }
     constructor(props) {
         super(props);
         this.state = {
             modal : false,
         }
         this.togglemodal.bind(this);
     }

     togglemodal = () => {

         this.setState(prevState => ({
             modal: !prevState.modal
         }));
     }

      scrollNavigation = () => {
          var doc = document.documentElement;
          var top = (window.pageYOffset || doc.scrollTop)  - (doc.clientTop || 0);
          if(top > 80)
          {
               document.getElementById('topnav').classList.add('nav-sticky');
          }
          else
          {
            document.getElementById('topnav').classList.remove('nav-sticky');
          }
      }

    render() {

        return (
            <React.Fragment>
                <Head>
                  <title>Social Media Content Creation for only $197/mo - Apprised Marketing</title>
                  <link rel='icon' href='/favicon.ico' />
                </Head>

                <Nav/>

                {/* Hero Start */}
                <Section/>
                <Counter  action={this.togglemodal} />

                {/* Counter */}
                <Portfolios action={this.togglemodal} />
                {/* Feature
                <Features />  */}
                <section className="pt-0 section" >
                <Trial action={this.togglemodal} />
                </section>
                <Work />

                {/* Testimonial */}
                <Testimonial />
                <KeyFeature action={this.togglemodal} />
                <Modal modal={this.state.modal} action={this.togglemodal} />
                <ContactForm />
                <div id="preloader" className="type2 d-none">
                    <div id="status">
                        <div className="spinner">
                            <div className="double-bounce1"></div>
                            <div className="double-bounce2"></div>
                        </div>
                    </div>
                </div>
                <Footer />
            </React.Fragment>
        );
    }
}

export default Index;
