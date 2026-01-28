// React Basic and Bootstrap
import React, { Component } from 'react';
import { ParallaxProvider } from 'react-scroll-parallax';

import AOS from 'aos';

import featur from '../../images/conversion/Features.jpg';
import quest from '../../images/conversion/questions.jpg';


import Video1 from "./video1";
import Case from "./case";
import Features  from './Features';
import ContactForm from './ContactForm';
import Modal from './modal';

import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/FooterAlt'

class Index extends Component {


    constructor(props) {
        super(props);
        this.state = {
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
              <title>Apprised Marketing</title>
              <link rel='icon' href='/favicon.ico' />
            </Head>
            <Nav/>


            <ParallaxProvider>

               <Video1 action={this.togglemodal} />
               <Features action={this.togglemodal} />
               <Case action={this.togglemodal} />

               <ContactForm action={this.togglemodal} />
              {/*   <News /> */}
              <Modal modal={this.state.modal} action={this.togglemodal} />

                <Footer/>
                </ParallaxProvider>
            </React.Fragment>
        );
    }
}

export default Index;
