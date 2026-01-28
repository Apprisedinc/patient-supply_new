// React Basic and Bootstrap
import React, { Component } from 'react';

// Import Generic components
import Work from './Work';
import Process from './process';
import ContactForm from '../homepage/ContactForm';
import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'

class Index extends Component {

    componentDidMount() {
        document.body.classList = "";
        window.addEventListener("scroll", this.scrollNavigation, true);
      }

    // Make sure to remove the DOM listener when the component is unmounted.
     componentWillUnmount() {
        window.removeEventListener("scroll",this.scrollNavigation, true);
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
                  <title>Our Work - Apprised Marketing</title>
                  <link rel='icon' href='/favicon.ico' />
                </Head>

                <Nav/>
                {/* Work  */}
                <Process/>
                {/* Work  */}
                <Work/>
                <ContactForm />
                <Footer/>
            </React.Fragment>
        );
    }
}

export default Index;
