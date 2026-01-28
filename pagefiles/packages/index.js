import React, { Component } from 'react';
import { Container } from "reactstrap";

//Import Components
import Section from "./top";
import FeatureDescription from "./this-describe";
import Slim from "./slim";
import Results from "./results";
import OurApproach from "./our-approach";
import Pricings from "./pricings";
import Alacarte from "./quote";
import Services from "./Services";
import { ParallaxProvider } from 'react-scroll-parallax';
import Modal from '../homepage/modal'; // modal

import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'

import AOS from 'aos';

//Import Images
import user from "../../images/icon/stairs.svg";
import calendar from "../../images/icon/marketing.svg";
import sandclock from "../../images/icon/Email.svg";
import classic02 from '../../images/Social-ads/facebook-ads.png';

class SocialAds extends Component { 
    state = {
        advantages : [
            { icon : "mdi-check", active: true, title : "Providing great work?", desc : ""},
            { icon : "mdi-check", active: true, title : "Loved by clients?", desc : ""},
            { icon : "mdi-close", active: false, title : "Expanding at a quick pace?", desc : ""},
        ],
        modal : false,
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
        window.addEventListener("scroll", this.scrollNavigation, true);

        var featurebox = document.getElementsByName("featurebox");
        for (var i=0; i<featurebox.length; i++){
            if( i !== 0){
                featurebox[i].classList.add("mt-5");
                featurebox[i].classList.add("mt-sm-0");
            }
        }

        if(!this.state.aos)  {
          AOS.init( {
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
        window.removeEventListener("scroll",this.scrollNavigation, true);
     }
       elementInViewport = (el) => {
        var top = el.offsetTop;
        var left = el.offsetLeft;
        var width = el.offsetWidth;
        var height = el.offsetHeight;

        while(el.offsetParent) {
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
          var resultslider = document.getElementById('resultslider');
          if(this.elementInViewport(resultslider))
          {
               resultslider.classList.add('active');
          }
          else
          {
            resultslider.classList.remove('active');
          }

      }
    render() {
        return (
            <React.Fragment>
                {/* render section */}
                <Head>
                  <title>Our Pricing - Apprised Marketing</title>
                  <link rel='icon' href='/favicon.ico' />
                  <meta name="description" content="Our Pricing is very affordable for the value we offer.  We use our proven methods to generate your business with leads, consistently.  See some of our results to learn more about what we can offer."/>
                </Head>
                <ParallaxProvider>
                <Nav/>

                <Section action={this.togglemodal} />
                <div className="position-relative">
                    <div className="no-zoom shape text-light">
                        <svg width="2099" height="130" viewBox="0 0 2099 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 129.778C1006.5 -161 2099 129.778 2099 129.778H0Z" fill="white"/>
                        </svg>

                    </div>
                {/*    <div className="arrow-svg text-center">
                        <svg className="" width="22" height="35" viewBox="0 0 22 35" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M10.9395 3.12781C11.3539 3.12781 11.7513 3.29243 12.0443 3.58545C12.3373 3.87848 12.502 4.27591 12.502 4.69031V32.8153C12.502 33.2297 12.3373 33.6271 12.0443 33.9202C11.7513 34.2132 11.3539 34.3778 10.9395 34.3778C10.5251 34.3778 10.1276 34.2132 9.8346 33.9202C9.54157 33.6271 9.37695 33.2297 9.37695 32.8153V4.69031C9.37695 4.27591 9.54157 3.87848 9.8346 3.58545C10.1276 3.29243 10.5251 3.12781 10.9395 3.12781Z" fill="#5A78D7"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M9.83323 0.459043C9.97837 0.313533 10.1508 0.198087 10.3406 0.119317C10.5304 0.0405464 10.734 0 10.9395 0C11.145 0 11.3485 0.0405464 11.5383 0.119317C11.7282 0.198087 11.9006 0.313533 12.0457 0.459043L21.4207 9.83404C21.7141 10.1274 21.8789 10.5254 21.8789 10.9403C21.8789 11.3552 21.7141 11.7531 21.4207 12.0465C21.1273 12.3399 20.7294 12.5048 20.3145 12.5048C19.8996 12.5048 19.5016 12.3399 19.2082 12.0465L10.9395 3.77467L2.67072 12.0465C2.37733 12.3399 1.9794 12.5048 1.56447 12.5048C1.14955 12.5048 0.75162 12.3399 0.458224 12.0465C0.164828 11.7531 0 11.3552 0 10.9403C0 10.5254 0.164828 10.1274 0.458224 9.83404L9.83323 0.459043Z" fill="#5A78D7"/>
                        </svg>

                    </div>*/}
                </div>
                    {/* Render Feature Description */}
                <FeatureDescription action={this.togglemodal}  advantages={this.state.advantages} />
                <Slim action={this.togglemodal}  advantages={this.state.advantages} />
                <Results cases={this.props.cases}/>
                <section className="section pb-md-5 info-section">
                    <div className="back"></div>
                    <div className="circle" data-aos="zoom-in" data-aos-duration="1200" data-aos-delay="200"></div>
                    {/* Render OurApproach */}
                    <OurApproach action={this.togglemodal}/>
                </section>
                    <Services />
                    <Pricings pricings={this.state.pricings} action={this.togglemodal} />
                    <div className="position-relative">
                        <div className=" shape text-light">
                              <svg xmlns="http://www.w3.org/2000/svg" width="2100" height="73" viewBox="0 0 2100 73" fill="none">
                              <path d="M0.5 0.5C982 162 2099.5 0.5 2099.5 0.5H0.5Z" fill="white"/>
                              </svg>
                        </div>
                    </div>

                    <Alacarte action={this.togglemodal} />
                    <Modal modal={this.state.modal} action={this.togglemodal} />
                    <Footer/>

                  </ParallaxProvider>
            </React.Fragment>
        );
    }
}

export default SocialAds;
