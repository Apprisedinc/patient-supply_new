// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col, Alert, Form, FormGroup, Input, Label } from 'reactstrap';
import Head from 'next/head'
import Nav from '../components/Layout/Topbar'
import Footer from '../components/Layout/Footer'

//Import components
import PageBreadcrumb from "../components/Shared/page-breadcrumb";

// import images
import bitcoin from '../images/icon/bitcoin.svg';
import Email from '../images/icon/Email.svg';
import location from '../images/icon/location.svg';
import contact from '../images/contact.png';
import ContactForm from '../pagefiles/conversion/ContactForm';


class PageContactOne extends Component {

    constructor(props) {
        super(props);
        this.state = {
            pathItems : [
                //id must required
                { id : 1, name : "Home", link : "/index" },
                { id : 2, name : "Contact Us" },
            ],
            Contactvisible : false
        }
        this.handleSubmit = this.handleSubmit.bind(this);
        this.sendMail.bind(this);
        this.callNumber.bind(this);
    }

    handleSubmit(event) {
        event.preventDefault();
        this.setState({Contactvisible : true});
    }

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

    sendMail(){
        window.location.href="mailto:hello@apprisedmarketing.com";
    }

    callNumber(){
        window.location.href="tel:7168170346";
    }

    render() {

        return (
            <React.Fragment>
                {/* breadcrumb */}
                <Head>
                  <title>Contact Us |  Apprised Marketing | Internet Marketing Company in Clarence, NY</title>
                  <meta name="description" content="Contact us today for website design, PPC or search engine optimization services. Our internet marketing company offers a variety of internet marketing solutions!" />
                  <link rel='icon' href='/favicon.ico' />
                </Head>

                <Nav />


                <div className="position-relative">
                    <div className="shape overflow-hidden text-white">
                        <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
                        </svg>
                    </div>
                </div>
                

                <ContactForm></ContactForm>
                <Footer/>


            </React.Fragment>
        );
    }

}
export default PageContactOne;
