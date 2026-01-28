// React Basic and Bootstrap
import React, { Component, useState, useEffect } from 'react';
import { Container, Row, Col } from 'reactstrap';

//Import Components
import SectionTitle from "../../components/Shared/section-title";
import CountUp from 'react-countup';
import Slider from "react-slick";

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

import ssvideo from '../../images/work/salon-sorella.webm';
import ssvideo2 from '../../images/work/salon-sorella.mp4';
import ssimg from '../../images/work/salon-sorella.thumb.jpg';

import kcvideo from '../../images/work/kistner.webm';
import kcvideo2 from '../../images/work/kistner.mp4';
import kcimg from '../../images/work/kistner.thumb.jpg';

import mdvideo from '../../images/work/mrdugan.webm';
import mdvideo2 from '../../images/work/mrdugan.mp4';
import mdimg from '../../images/work/mrdugan.thumb.jpg';

import mcvideo from '../../images/work/militaryholidaycardchallenge.webm';
import mcvideo2 from '../../images/work/militaryholidaycardchallenge.mp4';
import mcimg from '../../images/work/militaryholidaycardchallenge.thumb.jpg';

class Testi extends Component {

    constructor(props) {
        super(props);
        this.state = {
            clients : [
              { id : 1, logo : sorellalogo, name : "Salon Sorella" , url : "/portfolio/salon-sorella", number:238, effect: "%", desc : "Increase in Lead Acquisition after a few short weeks as well as reduction in the Cost per Lead by about 76%.", videoimg: ssimg, video:ssvideo, video2:ssvideo2 },
              { id : 2, logo : switalalogo, name : "Switala Berner" , url : "/portfolio/switala-berner", number:497, effect: "%", desc : "Decrease in Cost Per Conversion after three months of working together.", videoimg: swimg, video:swvideo, video2:swvideo2 },
              { id : 3, logo : kistnerlogo, name : "Kistner Conrete" , url : "/portfolio/kistner", number:237, effect: "%", desc : "Increase in Organic Traffic and 187% Increase in Lead form submissions since starting to work with Apprised.", videoimg: kcimg, video:kcvideo, video2:kcvideo2 },
              { id : 4, logo : mrduganlogo, name : "John Dugan" , url : "/portfolio/mrdugan", number:100, effect: "%", desc : "Increase in Lead Acquisition in about a month’s time.", videoimg: mdimg, video:mdvideo, video2:mdvideo },
              { id : 5, logo : militaryholidaycardchallengelogo, name : "militaryholidaycardchallenge" , url : "/portfolio/militaryholidaycardchallenge", number:489, effect: "% ", desc : "Increase in Website Traffic after a few short weeks with a new, dynamic website.", videoimg: mcimg, video:mcvideo, video2:mcvideo },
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
                            <h2 className="h1 mb-md-4 text-white text-uppercase" name="sectiontitle" ><span className="text-white-blue">Results</span> That Speak <br className="d-block d-md-none"/>For Themselves </h2>
                            </div>
                          </div>
                      </div>
                      <div style={{margin: "0 -10px"}}>
                      <Slider
                            {...settings}
                            ref={slider => (this.slider1 = slider)}

                        >
                            {
                              this.state.clients.map((client, key) =>
                              <div key={client.id}>
                              <Row>
                                <Col sm='5' className="pr-md-5 mb-2 mb-md-0">
                                  <div className="client-logo-top mb-4 pr-md-5 mr-md-5 "  data-aos="zoom-in" data-aos-duration="800" data-aos-delay="100"><img src={client.logo} className="img-fluid"/></div>
                                  <div className="mb-3 d-none d-sm-block">
                                    <a href={client.url}  className="btn btn-primary m-0 mr-md-2 mb-3 d-block d-md-inline-block" >View Case Study</a>
                                    <a href="/portfolio" className="btn btn-primary m-0 mb-3 d-block d-md-inline-block ">Full Portfolio</a>
                                  </div>
                                  <div className="d-none d-sm-block">
                                  <p className="h2 title mb-2 text-white-blue" name="sectiontitle"  ><CountUp end={client.number} delay={0} />{client.effect}</p>
                                  <p className="text-white para"  >{client.desc}</p>
                                  </div>
                                </Col>
                                <Col sm='7' className="rounded">
                                  <video className="work-video rounded shadow" data-aos="fade-left" data-aos-duration="600" data-aos-delay="0" loop="loop" muted={true} poster={client.videoimg} autoPlay="autoplay">
                                    <source src={client.video} type="video/webm" />
                                    <source src={client.video2} type="video/mp4" />
                                    Video not playing? <a href={client.video}>Download file</a> instead.
                                  </video>
                                  <div className="d-block d-sm-none mt-3">
                                  <p className="h2 title mb-2 text-white-blue" name="sectiontitle" ><CountUp end={client.number} delay={0} />{client.effect}</p>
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
                          }
                          </Slider>
                          </div>
                      <div className="client-logos">
                            {
                              this.state.clients.map((client, key) =>
                                  <div  className="client-logo" ><div  data-key={key}  className={ this.state.activeId === key ? "active inner" : "inner"  }    onClick={ this.handleClick.bind(this,key) }
><img src={client.logo} className="img-fluid" data-aos="fade-up" data-aos-duration="700" data-aos-delay={0 + 100*key}/></div></div>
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
