// React Basic and Bootstrap
import React, { Component, useState, useEffect } from 'react';
import { Container, Row, Col } from 'reactstrap';

//Import Components
import SectionTitle from "../../components/Shared/section-title";
import CountUp from 'react-countup';
import Slider from "react-slick";

import Link from "next/link";

//import images
import img3 from '../../images/packages/growth-bg.jpg';
/*import client1 from "../../images/client/SwitalaBernerLogo.png";
import client2 from "../../images/client/salonsorella logo.png";
import client3 from "../../images/client/kistner.png";
import client4 from "../../images/client/mrdugan.png";
import client5 from "../../images/client/military.png";*/

import client1 from "../../images/client/SwitalaBernerLogo.png";
import client2 from "../../images/client/salonsorella logo.png";
import client3 from "../../images/client/kistner.png";
import client4 from "../../images/client/mrdugan.png";
import client5 from "../../images/client/military.png";

import switalalogo from '../../images/work/SwitalaBernerLogo.png';
import kistnerlogo from '../../images/work/kistner.png';
import sorellalogo from '../../images/work/salon-sorella.png';
import militaryholidaycardchallengelogo from '../../images/work/militaryholidaycardchallenge.png';
import mrduganlogo from '../../images/work/mrdugan.png';


import screen1 from "../../images/work/switala.jpg";
import screen2 from "../../images/work/Salon-Sorella.jpg";
import screen3 from "../../images/work/Kistner-Concrete.jpg";
import screen4 from "../../images/work/militaryholidaycardchallenge-1.jpg";

import swvideo from '../../images/work/switala_VP8.webm';
import swvideo2 from '../../images/work/switala.mp4';
import swimg from '../../images/work/switala.thumb.jpg';
import swmob from '../../images/screens/switalaberner-mobile.jpg';
import swdesk from '../../images/screens/switalaberner-desktop.jpg';

import ssvideo from '../../images/work/salon-sorella.webm';
import ssvideo2 from '../../images/work/salon-sorella.mp4';
import ssimg from '../../images/work/salon-sorella.thumb.jpg';

import kcvideo from '../../images/work/kistner.webm';
import kcvideo2 from '../../images/work/kistner.mp4';
import kcimg from '../../images/work/kistner.thumb.jpg';

import mdvideo from '../../images/work/mrdugan.webm';
import mdvideo2 from '../../images/work/mrdugan.mp4';
import mddesk from '../../images/screens/mrdugan-desktop.jpg';
import mdmob from '../../images/screens/mrdugan-mobile.jpg';

import mdimg from '../../images/work/mrdugan.thumb.jpg';

import mcvideo from '../../images/work/militaryholidaycardchallenge.webm';
import mcvideo2 from '../../images/work/militaryholidaycardchallenge.mp4';
import mcimg from '../../images/work/militaryholidaycardchallenge.thumb.jpg';

import snydesk from '../../images/screens/sany-new-york.jpg';
import snymob from '../../images/screens/sany-new-york-mobile.jpg';
import snylogo from '../../images/work/sany-new-york-logo.png';

import upssdesk from '../../images/screens/upstate-steel.jpg';
import upssmob from '../../images/screens/upstate-steel-mobile.jpg';
import upsslogo from '../../images/work/upstate-steel-logo.png';

import bassdesk from '../../images/screens/buffaloautoskins.jpg';
import bassmob from '../../images/screens/buffaloautoskins-mobile.jpg';
import basslogo from '../../images/work/buffaloautoskins-logo.png';

import bbfdesk from '../../images/screens/buffalosbestflooring.jpg';
import bbfmob from '../../images/screens/buffalosbestflooring-mobile.jpg';
import bbflogo from '../../images/work/buffalosbestflooring-logo.png';

import laptop from '../../images/work/laptop.png';
import mobile from '../../images/work/phone.png';

class Testi extends Component {

    constructor(props) {
        super(props);
        this.state = {
            clients : [
              { id : 1, logo : snylogo, name : "SANY New York" , url : "/portfolio/sany-new-york", number:178, effect: "%", desc : "SANY New York is one of the most well known and growing industrial equipment supplier in the US.  Our team built a fully responsive", desktop: snydesk, mobile:snymob },
              { id : 2, logo : upsslogo, name : "Upstate Steel" , url : "/portfolio/upstate-steel", number:238, effect: "%", desc : "Upstate Steel is one of the most recognizable brands in the Western New York industrial scene. When they came to Apprised Marketing, their main goal was to increase traffic", desktop: upssdesk, mobile:upssmob },
              { id : 3, logo : basslogo, name : "Buffalo Auto Skins" , url : "/portfolio/buffalo-auto-skins", number:238, effect: "%", desc : "Buffalo Auto Skins is a premier Luxury Vinyl Wrap company located in Buffalo, NY.  Featuring Austin Weil, one of the top rated Vinyl Wrap experts in the industry.  With their incredibly unique work and distinctive", desktop: bassdesk, mobile:bassmob },
              { id : 4, logo : bbflogo, name : "Buffalo’s Best Flooring" , url : "/portfolio/buffalos-best-flooring", number:238, effect: "%", desc : "Buffalo’s Best Flooring needed a great looking website to get the word out about their flooring and installation service. Our developers designed a website to fit", desktop: bbfdesk, mobile:bbfmob },
              { id : 5, logo : mrduganlogo, name : "John Dugan" , url : "/portfolio/mrdugan", number:100, effect: "%", desc : "John Dugan has been a teacher & tutor out of the D.C. area for over 15 years. Mr. Dugan specializes in preparing students for the HSPT and SSAT examinations. The COVID-19", videoimg: mdimg, desktop: mddesk, mobile:mdmob },
              { id : 6, logo : switalalogo, name : "Switala Berner" , url : "/portfolio/switala-berner", number:497, effect: "%", desc : "Being a leader in Construction, Switala-Berner sought the help of Apprised to improve the performance of their website & lead acquisition", desktop: swdesk, mobile:swmob },

      /*        { id : 1, logo : sorellalogo, name : "Salon Sorella" , url : "/portfolio/salon-sorella", number:238, effect: "%", desc : "Increase in Lead Acquisition after a few short weeks as well as reduction in the Cost per Lead by about 76%.", videoimg: ssimg, video:ssvideo, video2:ssvideo2 },
              { id : 3, logo : kistnerlogo, name : "Kistner Conrete" , url : "/portfolio/kistner", number:237, effect: "%", desc : "Increase in Organic Traffic and 187% Increase in Lead form submissions since starting to work with Apprised.", videoimg: kcimg, video:kcvideo, video2:kcvideo2 },
              { id : 5, logo : militaryholidaycardchallengelogo, name : "militaryholidaycardchallenge" , url : "/portfolio/militaryholidaycardchallenge", number:489, effect: "% ", desc : "Increase in Website Traffic after a few short weeks with a new, dynamic website.", videoimg: mcimg, video:mcvideo, video2:mcvideo }, */
            ],
            activeId: 0,
            nav1: null,
            nav2: null

        }
        this.handleClick = this.handleClick.bind(this);

    }
    handleClick(id) {
      this.state.nav1.slickGoTo(id);
      this.setState({ activeId: id })
    }


    componentDidMount() {
      this.setState({
        nav1: this.slider1,
        nav2: this.slider2
      });
    }

    render() {
      var nav1, nav2;
      var settings = {
              dots: false,
              arrows: true,
              speed: 1000,
              slidesToShow: 1,
              slidesToScroll: 1,
              initialSlide: 0,
              infinite: false,

            responsive: [
              {
                breakpoint: 1024,
                settings: {
                  slidesToShow: 1,
                  slidesToScroll: 1,
                }
              },
              {
                breakpoint: 768,
                settings: {
                  slidesToShow: 1,
                  slidesToScroll: 1,
                }
              },
              {
                breakpoint: 480,
                settings: {
                  slidesToShow: 1,
                  slidesToScroll: 1,

                }
              }
            ]
          };

        var settingsThumbs = {
          slidesToShow: 6,
          slidesToScroll: 1,
          dots: true,
          swipeToSlide: true,
          focusOnSelect: true,
          infinite: false,

          responsive: [
            {
              breakpoint: 1024,
              settings: {
                slidesToShow: 6,
                slidesToScroll: 1,
                dots: true
              }
            },
            {
              breakpoint: 768,
              settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
                rows: 2,
                slidesPerRow: 1
              }
            }
          ],
        };


        return (
            <React.Fragment>
                <section className="section packages-results" style={{ backgroundImage: `url(${img3})` }} id="results">
                    <Container>
                      <div className="justify-content-center row">
                        <div className="col-12">
                          <div className="section-title mb-md-4 pb-2" name="maintitle">
                            <h1 className="h6 text-white">Full Service Digital Marketing</h1>
                            <p className="h1 mb-md-4 text-white text-uppercase" name="sectiontitle" ><span className="text-white-blue">Results</span> That Speak <br className="d-block d-md-none"/>For Themselves </p>
                            </div>
                          </div>
                      </div>
                      <div style={{margin: "0 -10px"}} id="resultslider">
                      <Slider
                            {...settings}
                            ref={slider => (this.slider1 = slider)}

                        >
                                                      {
                              this.props.cases.map((client, key) =>
                              <div key={key}>
                              <Row>
                                <Col sm='5' className="pr-md-5 mb-2 mb-md-0">
                                  <div className="text-left client-logo-top mb-3 pr-md-5 mr-md-5 "  data-aos="zoom-in" data-aos-duration="800" data-aos-delay="100"><img src={client.logo} className="img-fluid"/></div>
                                  <div className="d-none d-sm-block pb-3">
                                  <p className="text-white para "  >{client.shortdesc || client.desc || ""}</p>
                                  </div>
                                  {(client.website || (client.useCustomReadMoreLink && client.customReadMoreUrl)) && (
                                    <div className="mt-3 d-none d-sm-block">
                                      <a href={client.website || client.customReadMoreUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary m-0 mr-md-2 mb-3 d-block d-md-inline-block">Visit Website</a>
                                    </div>
                                  )}

                                </Col>
                                <Col sm='7' className="rounded ">
                                  <div className="site-screens" >
                                    {client.fullpagedesktop && <div className="site-screen-desktop"  data-aos="fade-up" data-aos-duration="800" data-aos-delay="100" style={{ backgroundImage: `url(${laptop})` }}>
                                            <div className="site-screen-desktop-inner" style={{ backgroundImage: "url(/"+client.fullpagedesktop.replace(/\\/g, '/')+")" }}>
                                            </div>
                                          </div> }
                                      {client.fullpagemobile && <div className="site-screen-mobile"  data-aos="fade-left" data-aos-duration="800" data-aos-delay="100">
                                        <div className="site-screen-mobile-bg" style={{ backgroundImage: `url(${mobile})` }}>
                                        </div>
                                        <div className="site-screen-mobile-inner" style={{ backgroundImage: "url(/"+client.fullpagemobile.replace(/\\/g, '/')+")" }}>
                                        </div>
                                      </div>}
                                  </div>
                                  <div className="d-block d-sm-none mt-3">
                                  <p className="text-white para"  >{client.shortdesc || client.desc || ""}</p>
                                  </div>
                                  {(client.website || (client.useCustomReadMoreLink && client.customReadMoreUrl)) && (
                                    <div className="mt-4 d-block d-sm-none">
                                      <a href={client.website || client.customReadMoreUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary m-0 mr-md-2 mb-3 d-block d-md-inline-block">Visit Website</a>
                                    </div>
                                  )}

                                </Col> 
                              </Row>
                              </div>
                              )
                            }

                            {
/*                               this.state.clients.map((client, key) =>
                              <div key={client.id}>
                              <Row>
                                <Col sm='5' className="pr-md-5 mb-2 mb-md-0">
                                  <div className="text-left client-logo-top mb-3 pr-md-5 mr-md-5 "  data-aos="zoom-in" data-aos-duration="800" data-aos-delay="100"><img src={client.logo} className="img-fluid"/></div>
                                  <div className="d-none d-sm-block pb-3">
                                  <p className="text-white para "  >{client.desc}... <Link href={client.url}><a>[continued]</a></Link> </p>
                                  </div>
                                  <div className="mt-3 d-none d-sm-block">
                                    <a href={client.url}  className="btn btn-primary m-0 mr-md-2 mb-3 d-block d-md-inline-block" >View Case Study</a>
                                    <a href="/portfolio" className="btn btn-primary m-0 mb-3 d-block d-md-inline-block ">Full Portfolio</a>
                                  </div>

                                </Col>
                                <Col sm='7' className="rounded ">
                                  <div className="site-screens" >
<div className="site-screen-desktop"  data-aos="fade-up" data-aos-duration="800" data-aos-delay="100" style={{ backgroundImage: `url(${laptop})` }}>
                                      <div className="site-screen-desktop-inner" style={{ backgroundImage: `url(${client.desktop})` }}>
                                            </div>
                                          </div>
                                    <div className="site-screen-mobile"  data-aos="fade-left" data-aos-duration="800" data-aos-delay="100">
                                      <div className="site-screen-mobile-bg" style={{ backgroundImage: `url(${mobile})` }}>
                                      </div>
                                      <div className="site-screen-mobile-inner" style={{ backgroundImage: `url(${client.mobile})` }}>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="d-block d-sm-none mt-3">
                                  <p className="text-white para"  >{client.desc}</p>
                                  </div>
                                  <div className="mt-4 d-block d-sm-none">
                                    <a href={client.url}  className="btn btn-primary m-0 mr-md-2 mb-3 d-block d-md-inline-block" >View Case Study</a>
                                    <a href="/portfolio" className="btn btn-primary m-0 mb-3 d-block d-md-inline-block ">Full Portfolio</a>
                                  </div>

                                </Col>
                              </Row>
                              </div>
                              )
 */                          }
                          </Slider>
                          </div>
                      <div className="client-logos">
                            {
                              this.props.cases.map((client, key) =>
                                  <div  className="client-logo" ><div  data-key={key}  className={ this.state.activeId === key ? "active inner" : "inner"  }    onClick={ this.handleClick.bind(this,key) }
>{client.logowhite && <img src={"/"+client.logowhite.replace(/\\/g, '/')}  className="img-fluid" data-aos="fade-up" data-aos-duration="700" data-aos-delay={0 + 100*key}/>} </div></div>
                              )
                          }
                          </div>
                    </Container>
                </section>
              {/*     <div className="position-relative">
                    <div className="shape overflow-hidden text-white">
                        <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
                        </svg>
                    </div>
                </div> */ }
            </React.Fragment>
        );
    }
}

export default Testi;
