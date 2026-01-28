// React Basic and Bootstrap
import React, { Component } from 'react';
import { ParallaxProvider } from 'react-scroll-parallax';

// import generic component
import Slider from "./Slider";
import Features  from './Features';
import Cta from './trial';
import ContactForm from './ContactForm';
import Portfolio from '../websites/portfolio';
import Testimonial from './Testimonial';
import About from './About';
import Modal from './modal';
import Modal2 from './modal2';
import Modal3 from './modal3';
import Modal4 from './modal4';

import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'

import { Container, Row, Col } from 'reactstrap';
import Link from 'next/link';

// Import images
import img3 from '../../images/3.jpg';

class Index extends Component {

    constructor(props) {
        super(props);
        this.state = {
            modal : false,
            modal2 : false,
            modal3 : false,
            modal4 : false,
        }
        this.togglemodal.bind(this);
        this.togglemodal2.bind(this);
        this.togglemodal3.bind(this);
        this.togglemodal4.bind(this);
    }

      componentDidMount() {
        document.body.classList = "";
        window.addEventListener("scroll", this.scrollNavigation, true);
      }

     // Make sure to remove the DOM listener when the component is unmounted.
     componentWillUnmount() {
        window.removeEventListener("scroll",this.scrollNavigation, true);
     }

     togglemodal = (e) => {
         e.preventDefault();
         this.setState(prevState => ({
             modal: !prevState.modal
         }));
     }


     togglemodal2 = (e) => {
         e.preventDefault();
         this.setState(prevState => ({
             modal2: !prevState.modal2
         }));
     }


     togglemodal3 = (e) => {
         e.preventDefault();
         this.setState(prevState => ({
             modal3: !prevState.modal3
         }));
     }


     togglemodal4 = (e) => {
         e.preventDefault();
         this.setState(prevState => ({
             modal4: !prevState.modal4
         }));
     }


      scrollNavigation = () => {
          var doc = document.documentElement;
          var top = (window.pageYOffset || doc.scrollTop)  - (doc.clientTop || 0);
          if(top > 80)
          {
               document.getElementById('topnav').classList.add('nav-sticky');
          } else {
            document.getElementById('topnav').classList.remove('nav-sticky');
          }
      }

    render() {

        return (
            <React.Fragment>
            <Head>
              <title>Apprised Marketing</title>
              <link rel='icon' href='/favicon.ico' />
            </Head>
            <Nav/>
            <section className="section  " >
            </section>
            <section className="section bg-cta " style={{ background : `url(${img3})`, backgroundPosition: 'center center' }} >
                    <div className="bg-overlay"></div>
                    <Container>
                        <Row className="justify-content-center">
                            <Col xs="12" className="text-center">
                                <div className="section-title">
                                    <h4 className="title title-dark text-white mb-4">Test the modals.</h4>
                                     <a href="#" onClick={this.togglemodal} className="btn btn-primary rounded mr-2 mb-2"><i className="mdi mdi-email"></i> Modal 1 </a>
                                     <a href="#" onClick={this.togglemodal2} className="btn btn-primary rounded mr-2 mb-2"><i className="mdi mdi-email"></i> Modal 2 </a>
                                     <a href="#" onClick={this.togglemodal3} className="btn btn-primary rounded mr-2 mb-2"><i className="mdi mdi-email"></i> Modal 3 </a>
                                     <a href="#" onClick={this.togglemodal4} className="btn btn-primary rounded mr-2 mb-2"><i className="mdi mdi-email"></i> Modal 4 </a>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </section>

              <Cta action={this.togglemodal} />


              {/*   <News /> */}
              <Modal modal={this.state.modal} action={this.togglemodal} />
              <Modal2 modal={this.state.modal2} action={this.togglemodal2} />
              <Modal3 modal={this.state.modal3} action={this.togglemodal3} />
              <Modal4 modal={this.state.modal4} action={this.togglemodal4} />

                <Footer/>
            </React.Fragment>
        );
    }
}

export default Index;
