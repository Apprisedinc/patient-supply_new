// React Basic and Bootstrap
import React, { Component } from 'react';
import { ParallaxProvider } from 'react-scroll-parallax';

import AOS from 'aos';



// import generic component
import Slider from "./hero";

import ThisDescribe from "./this-describe";
import PackagesInclude from "./all-packages-include";
import Results from "./results";
import Services from './Services';
import Cta from './Cta';
import Numbers from './Numbers';
import WhyApprised from './WhyApprised';
import ContactForm from './ContactForm';

/*
import Ebook from "./ebook";
import Portfolio from '../websites/portfolio';
// import Testimonial from './Testimonial';

import Modal from './modal';
*/
import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'
import Partnerships from './Partnerships';

class Index extends Component {


  constructor(props) {
    super(props);
    this.state = {
      advantages: [
        { icon: "mdi-check", active: true, title: "Providing great work?", desc: "" },
        { icon: "mdi-check", active: true, title: "Loved by clients?", desc: "" },
        { icon: "mdi-close", active: false, title: "Expanding at a quick pace?", desc: "" },
      ],
      modal: false,
      aos: false,
    }
    this.togglemodal.bind(this);
  }

  componentDidMount() {
    document.body.classList = "";
    window.addEventListener("scroll", this.scrollNavigation, true);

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
  // Make sure to remove the DOM listener when the component is unmounted.
  componentWillUnmount() {
    window.removeEventListener("scroll", this.scrollNavigation, true);
  }
  elementInViewport = (el) => {
    var top = el.offsetTop;
    var left = el.offsetLeft;
    var width = el.offsetWidth;
    var height = el.offsetHeight;

    while (el.offsetParent) {
      el = el.offsetParent;
      top += el.offsetTop;
      left += el.offsetLeft;
    }

    return (
      top >= window.pageYOffset &&
      left >= window.pageXOffset &&
      (top + height) <= (window.pageYOffset + window.innerHeight) &&
      (left + width) <= (window.pageXOffset + window.innerWidth)
    );
  }


  scrollNavigation = () => {

    var resultslider = document.getElementById('resultslider');
    if (this.elementInViewport(resultslider)) {
      resultslider.classList.add('active');
    }
    else {
      resultslider.classList.remove('active');
    }

  }

  togglemodal = (e) => {
    e.preventDefault();
    this.setState(prevState => ({
      modal: !prevState.modal
    }));
  }


  render() {

    return (
      <div className="apprised-homepage">
        <Head>
          <title>Internet Marketing Company in Clarence, NY | Search Engine Optimization, Website Design & PPC Services Clarence, NY</title>
          <meta name="description" content="We are Clarence’s expert web design, search engine optimization, social media, PPC services & more.  Visit our site to learn more about the internet marketing services we offer!" />
          <link rel='icon' href='/favicon.ico' />
        </Head>
        <Nav transparent />


        <ParallaxProvider>

          <Slider action={this.togglemodal} />
          <PackagesInclude />
          <ThisDescribe action={this.togglemodal} advantages={this.state.advantages} />
          <Results cases={this.props.cases} />
          {/*                <img src={ad} className="img-fluid" />
 */}
          <Services action={this.togglemodal} />
          <Cta action={this.togglemodal} />
          <Numbers action={this.togglemodal} />
          <WhyApprised action={this.togglemodal} />
          <Partnerships />
          <ContactForm />
          <Footer />
          {/*                <div className="position-relative">
                   <div className="no-zoom shape text-light">
                       <svg width="2099" height="130" viewBox="0 0 2099 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                       <path d="M0 129.778C1006.5 -161 2099 129.778 2099 129.778H0Z" fill="white"/>
                       </svg>

                   </div>
               </div>

                 <Cta action={this.togglemodal} />
                  <Portfolio />

                <About action={this.togglemodal}  />
              <Modal modal={this.state.modal} action={this.togglemodal} />

                <Footer/>*/}
        </ParallaxProvider>
      </div>
    );
  }
}

export default Index;
