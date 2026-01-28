// React Basic and Bootstrap
import React, { Component } from 'react';
import { ParallaxProvider } from 'react-scroll-parallax';

import AOS from 'aos';



// import generic component
import Slider from "./Slider";
import Help1 from "./help-gray";
import Help3 from "./help-gray-2";
import Help2 from "./help-white";
import Help4 from "./help-white-2";
import Features  from './Features';
import Cta from './Cta';
import ContactForm from './ContactForm';
import Testimonials from './Testimonial';
// import Testimonial from './Testimonial';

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
              <title>Apprised Marketing</title>
              <link rel='icon' href='/favicon.ico' />
            </Head>
            <Nav/>


            <ParallaxProvider>

               <Slider action={this.togglemodal}/>
               <Help1 action={this.togglemodal}  advantages={this.state.advantages} />

               <Help2 action={this.togglemodal} />

               <Help3 action={this.togglemodal} />

               <Help4 action={this.togglemodal} />
               <Testimonials action={this.togglemodal} />

               <Cta action={this.togglemodal} />

              {/*   <News /> */}
              <Modal modal={this.state.modal} action={this.togglemodal} />

                <Footer/>
                </ParallaxProvider>
            </React.Fragment>
        );
    }
}

export default Index;
