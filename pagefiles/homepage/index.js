// React Basic and Bootstrap
import React, { Component } from 'react';
import { ParallaxProvider } from 'react-scroll-parallax';

import AOS from 'aos';



// import generic component
import Slider from "../packages/top";
import ThisDescribe from "../packages/this-describe";
import Ebook from "./ebook";
import Features  from './Features';
import Cta from './Cta';
import ContactForm from './ContactForm';
import Portfolio from '../websites/portfolio';
// import Testimonial from './Testimonial';
import Results from "../packages/results";

import About from './About';
import Modal from './modal';

import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'

class Index extends Component {


    constructor(props) {
        super(props);
        this.state = {
            advantages : [
                { icon : "mdi-check", active: true, title : "Providing great work?", desc : ""},
                { icon : "mdi-check", active: true, title : "Loved by clients?", desc : ""},
                { icon : "mdi-close", active: false, title : "Expanding at a quick pace?", desc : ""},
            ],
            modal : false,
            aos: false,
        }
        this.togglemodal.bind(this);
    }

    componentDidMount() {
        document.body.classList = "";
        window.addEventListener("scroll", this.scrollNavigation, true);

        var featurebox = document.getElementsByName("featurebox");
        for (var i=0; i<featurebox.length; i++){
        //    if( i !== 0){
                featurebox[i].classList.add("mt-5");
                featurebox[i].classList.add("mt-sm-0");
        //    }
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

     togglemodal = (e) => {
        e.preventDefault();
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
          } else {
            document.getElementById('topnav').classList.remove('nav-sticky');
          }
      }

    render() {

        return (
            <React.Fragment>
            <Head>
              <title>Internet Marketing Company in Clarence, NY | Search Engine Optimization, Website Design & PPC Services Clarence, NY</title>
              <meta name="description" content="We are Clarence’s expert web design, search engine optimization, social media, PPC services & more.  Visit our site to learn more about the internet marketing services we offer!" />
              <link rel='icon' href='/favicon.ico' />
            </Head>
            <Nav/>


            <ParallaxProvider>

               <Slider action={this.togglemodal}/>
               <div className="position-relative">
                   <div className="no-zoom shape text-light">
                       <svg width="2099" height="130" viewBox="0 0 2099 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                       <path d="M0 129.778C1006.5 -161 2099 129.778 2099 129.778H0Z" fill="white"/>
                       </svg>

                   </div>
               </div>
               <ThisDescribe action={this.togglemodal}  advantages={this.state.advantages} />
               <Results cases={this.props.cases} />

             <Features action={this.togglemodal} />
                 <Cta action={this.togglemodal} />
                  <Portfolio />

                <About action={this.togglemodal}  />
              {/*   <News /> */}
              <Modal modal={this.state.modal} action={this.togglemodal} />

                <ContactForm />
                <Footer/>
                </ParallaxProvider>
            </React.Fragment>
        );
    }
}

export default Index;
