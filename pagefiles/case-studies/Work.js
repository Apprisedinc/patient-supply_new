// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Link from 'next/link';

import Lightbox from 'react-image-lightbox';



// Import images
import img1 from '../../images/work/kistner.jpg';
import img2 from '../../images/work/top.jpg';
import img3 from '../../images/work/salon-sorella-image.jpg';
import img4 from '../../images/work/militaryholidaycardchallenge.jpg';
import img5 from '../../images/work/mrdugan.jpg';
import img6 from '../../images/work/UpState-Steel.jpg';

import img13 from '../../images/work/13.jpg';
import img14 from '../../images/work/14.jpg';
import img15 from '../../images/work/15.jpg';
import img16 from '../../images/work/16.jpg';
import img17 from '../../images/work/17.jpg';
import img18 from '../../images/work/18.jpg';
import img19 from '../../images/work/19.jpg';
import img20 from '../../images/work/20.jpg';

//creating array of images for image portfolio
const images = [
    img1, img2, img6, img4, img5, img3
];

import logobg from "../../images/work/logo-bg.png";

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

import snydesk from '../../images/screens/sany-new-york.jpg';
import snymob from '../../images/screens/sany-new-york-mobile.jpg';
import snylogo from '../../images/client/logo-sany-ny.png';

import upssdesk from '../../images/screens/upstate-steel.jpg';
import upssmob from '../../images/screens/upstate-steel-mobile.jpg';
import upsslogo from '../../images/client/upstateSteelLogo.png';

import bassdesk from '../../images/screens/buffaloautoskins.jpg';
import bassmob from '../../images/screens/buffaloautoskins-mobile.jpg';
import basslogo from '../../images/client/buffaloautoskins.png';

import bbfdesk from '../../images/screens/buffalosbestflooring.jpg';
import bbfmob from '../../images/screens/buffalosbestflooring-mobile.jpg';
import bbflogo from '../../images/client/bbf.png';

import laptop from '../../images/work/laptop.png';
import mobile from '../../images/work/phone.png';


class Work extends Component {

    constructor(props) {
        super(props);
        this.state = {
          clients : [
            { id : 1, logo : snylogo, name : "SANY New York" , url : "/portfolio/sany-new-york", number:238, effect: "%", desc : "SANY New York is one of the most well known and growing industrial equipment supplier in the US.  Our team built a fully responsive,  responsive website that focuses on SANY’s New York Website with the flexibility to add more as the company", desktop:snydesk, mobile: snymob, videoimg: ssimg, video:ssvideo, video2:ssvideo2, services: ["Interactive Analytic Dashboard","SLIM","Website Built by Apprised","Search Engine Marketing Campaign","Strategy planning & Goal discovery"] },
            { id : 2, logo : upsslogo, name : "Upstate Steel" , url : "/portfolio/upstate-steel", desc : "SANY New York is one of the most well known and growing industrial equipment supplier in the US.  Our team built a fully responsive,  responsive website that focuses on SANY’s New York Website with the flexibility to add more as the company", desktop:upssdesk, mobile: upssmob, services: ["Website Built by Apprised","Lead Generation","Goal Discovery & Planning","SLIM"] },
            { id : 3, logo : basslogo, name : "Buffalo Auto Skins" , url : "/portfolio/buffalo-auto-skins", desc : "Buffalo Auto Skins is a premier Luxury Vinyl Wrap company located in Buffalo, NY.  Featuring Austin Weil, one of the top rated Vinyl Wrap experts in the industry.  With their incredibly unique work and distinctive culture, we knew right  away that  Buffalo Auto Skins would be a good", desktop:bassdesk, mobile: bassmob, services: ["SLIM Plus","Website Built by Apprised","Search Engine Marketing Campaign","Strategy Planning & Goal Discovery"] },
            { id : 4, logo : bbflogo, name : "Buffalos Best Flooring" , url : "/portfolio/buffalos-best-flooring", desc : "Buffalo’s Best Flooring needed a great looking website to get the word out about their flooring and installation service. Our developers designed a website to fit their brand and make it easy for consumers to learn about their services. The website features a custom ", desktop:bbfdesk, mobile: bbfmob, services: ["SLIM +","Website Built by Apprised ","Search Engine Marketing Campaign","Goal Discovery & Strategy Planning"] },
            { id : 5, logo : client2, name : "Salon Sorella" , url : "/portfolio/salon-sorella", number:238, effect: "%", desc : "Salon Sorella is a newly introduced and fast growing beauty salon located on Main St. in Clarence, New York. They offer a range of services such as women’s cuts, lash & hair extensions, and coloring. Salon Sorella contacted Apprised Marketing to improve their online presence & lead acquisition. After a few short weeks, we were able to increase lead acquisition by 238% as well as reduce the cost per lead by", videoimg: ssimg, video:ssvideo, video2:ssvideo2, services: ["Brand New Website","Local SEO Campaign","Google My Business Optimization + Premium Posts","User friendly Chat Bot","High Tempo Landing Page Testing","Social Media Management"] },
            { id : 6, logo : client1, name : "Switala Berner" , url : "/portfolio/switala-berner", number:497, effect: "%", desc : "Being a leader in Construction, Switala-Berner sought the help of Apprised to improve the performance of their website & lead acquisition efforts. After three months of working together, we were able to reduce the cost per lead by 497% while increasing conversion rates over 300% - and that was just the beginning. With campaign expansion and", videoimg: swimg, video:swvideo, video2:swvideo2, services: ["Brand New Beautiful Website", "Advanced SEO Campaign", "Local SEO Campaign", "GMB Optimization"] },
            { id : 7, logo : client3, name : "Kistner Conrete" , url : "/portfolio/kistner", number:237, effect: "%", desc : "Kistner Conrete, a leader in pre cast concrete had an established, successful business. Before working with  Apprised Marketing, Kistner concrete’s marketing efforts in their SEO & Website performance wasn’t as good as they wanted it to be.  They needed to find an agency that could adapt to their traffic-heavy industry while helping to surpass their competitors and gain and edge in their industry. Since starting to work with Apprised they’ve seen a 237%", videoimg: kcimg, video:kcvideo, video2:kcvideo2 , services: ["Weekly Edit Meetings","Local SEO Optimization","High Tempo Landing Page Testing","Social Media Management","User Friendly Website Dashboard","User Friendly Chat Bot"] },
            { id : 8, logo : client4, name : "John Dugan" , url : "/portfolio/mrdugan", number:100, effect: "%", desc : "John Dugan has been a teacher & tutor out of the D.C. area for over 15 years. Mr. Dugan specializes in preparing students for the HSPT and SSAT examinations. The COVID-19 pandemic changed Mr. Dugan’s business model from in-person to online. Mr. Dugan contacted Apprised Marketing in hopes to create a brand new website and increase his online presence. Mr. Dugan has utilized", videoimg: mdimg, video:mdvideo, video2:mdvideo2 , services: ["New Website","Local SEO optimization","GMB Optimization + Premium Posts","High Tempo Landing Page Testing","Social Media Management"] },
            { id : 9, logo : client5, name : "Holiday Cards For Our Military Challenge" , url : "/portfolio/militaryholidaycardchallenge", number:489, effect: "% ", desc : "Holiday Cards For Our Military Challenge is a non-profit organization which sends personalized cards to our deployed U.S. troops. Since 2003, Dr. Laura Landerman-Garber has dedicated her free time to sending over 240,000+ cards to our troops. Holiday Cards For Our Military Challenge contacted Apprised Marketing looking to improve their website and", videoimg: mcimg, video:mcvideo, video2:mcvideo2 , services: ["Brand New Website","Local SEO Optimization","High Tempo Landing Page Testing","Social Media Management","User Friendly Website Dashboard,","User Friendly Chat Bot"] },
          ],

            displayCategory: "All",
            photoIndex: 0,
            isOpen: false,
        }
        this.setCategory.bind(this);
    }

    setCategory(category) {
        this.setState({
          displayCategory: category
        });
    }

    render() {
        const { photoIndex, isOpen } = this.state;
        return (
            <React.Fragment>
                <section className="pt-0 pt-md-0 projects-section">
                    <div className="circles">
                      <div className="circle-1">
                      </div>
                    </div>

                        { this.props.cases
                            .map((client, key) => (
                              <div className="list-project py-5" key={key}>
                              <Container >
                                  <Row className="container-grid  ">
                                  <Col sm='4' className="">
                                  {client.video1 ? (
                                        <div className="list-project-left" data-aos="fade-right" data-aos-duration="800" data-aos-delay="0" >
                                          <video className="work-video rounded shadow"  loop="loop" muted={true} poster={client.videoimg} autoPlay playsInline >
                                            <source src={client.video1 && "/"+client.video1.replace(/\\/g, '/')} type="video/webm" />
                                            <source src={client.video2 && "/"+client.video2.replace(/\\/g, '/')} type="video/mp4" />
                                            Video not playing? <a href={"/"+client.video1 && client.video1.replace(/\\/g, '/')}>Download file</a> instead.
                                          </video>
                                          {client.logo && <div className="client-logo-list" style={{backgroundImage:  `url(${logobg})`}}><img src={"/"+client.logo.replace(/\\/g, '/')} className="img-fluid" onError={(e) => { e.target.style.display = 'none'; }} /></div> }
                                        </div>
                                      ) : (
                                      <div className="list-project-left slick-active" data-aos="fade-right" data-aos-duration="800" data-aos-delay="0" >
                                        <div className="site-screens" >
                                        {client.fullpagedesktop && client.fullpagemobile ? (
                                          // Show laptop/mobile format if both images exist
                                          <>
                                            <div className="site-screen-desktop" data-aos="fade-up" data-aos-duration="800" data-aos-delay="100" style={{ backgroundImage: `url(${laptop})` }}>
                                              <div className="site-screen-desktop-inner" style={{ backgroundImage: "url(/"+client.fullpagedesktop.replace(/\\/g, '/')+")" }}></div>
                                            </div>
                                            <div className="site-screen-mobile" data-aos="fade-left" data-aos-duration="800" data-aos-delay="500">
                                              <div className="site-screen-mobile-bg" style={{ backgroundImage: `url(${mobile})` }}></div>
                                              <div className="site-screen-mobile-inner" style={{ backgroundImage: "url(/"+client.fullpagemobile.replace(/\\/g, '/')+")" }}></div>
                                            </div>
                                          </>
                                        ) : client.fullpagedesktop ? (
                                          // Show single image if only desktop exists
                                          <img 
                                            src={"/" + client.fullpagedesktop.replace(/\\/g, '/')} 
                                            alt={client.title}
                                            className="img-fluid rounded shadow"
                                            style={{ width: '100%', height: 'auto' }}
                                            data-aos="fade-up" 
                                            data-aos-duration="800" 
                                            data-aos-delay="100"
                                            onError={(e) => {
                                              e.target.style.display = 'none';
                                            }}
                                          />
                                        ) : null}
                                        </div>
                                        {client.logo && <div className="client-logo-list" style={{backgroundImage:  `url(${logobg})`}}><img src={"/"+client.logo.replace(/\\/g, '/')} className="img-fluid" onError={(e) => { e.target.style.display = 'none'; }} /></div> }
                                      </div>
                                      )}

                                  </Col>
                                  <Col sm='8' className=" mb-2 mb-md-0">
                                    <div className="">
                                    <p className=" h2" data-aos="fade-left" data-aos-duration="800" data-aos-delay="100" >{client.title}</p>
                                    <p className="client-info para" data-aos="fade-left" data-aos-duration="800" data-aos-delay="200" >{client.shortdesc}... <a href={"/portfolio/"+client.url} className="text-primary">continued</a></p>
                                    <ul className="client-services">

                                    { client.service1 &&  <li data-aos="fade-left" data-aos-duration="800" data-aos-delay={400}>{client.service1}</li> }
                                    {  client.service2 &&  <li data-aos="fade-left" data-aos-duration="800" data-aos-delay={500}>{client.service2}</li>  }
                                    {  client.service3 &&  <li data-aos="fade-left" data-aos-duration="800" data-aos-delay={600}>{client.service3}</li>  }
                                    {  client.service4 &&  <li data-aos="fade-left" data-aos-duration="800" data-aos-delay={700}>{client.service4}</li>  }
                                    {  client.service5 &&  <li data-aos="fade-left" data-aos-duration="800" data-aos-delay={800}>{client.service5}</li>  }
                                    {  client.service6 &&  <li data-aos="fade-left" data-aos-duration="800" data-aos-delay={900}>{client.service6}</li>  }
                                    {  client.service7 &&  <li data-aos="fade-left" data-aos-duration="800" data-aos-delay={900}>{client.service7}</li>  }
                                    {  client.service8 &&  <li data-aos="fade-left" data-aos-duration="800" data-aos-delay={900}>{client.service8}</li>  }
                                    </ul>
                                    </div>

                                    {!client.hideReadMoreButton && (
                                      <div className="mt-2">
                                      <a 
                                        href={client.useCustomReadMoreLink && client.customReadMoreUrl ? client.customReadMoreUrl : "/portfolio/"+client.url} 
                                        className="btn btn-primary m-0 d-block d-md-inline-block" 
                                        data-aos="zoom-in" 
                                        data-aos-duration="800" 
                                        data-aos-delay="100"
                                        target={client.useCustomReadMoreLink && client.customReadMoreUrl && (client.customReadMoreUrl.startsWith("http://") || client.customReadMoreUrl.startsWith("https://")) ? "_blank" : undefined}
                                        rel={client.useCustomReadMoreLink && client.customReadMoreUrl && (client.customReadMoreUrl.startsWith("http://") || client.customReadMoreUrl.startsWith("https://")) ? "noopener noreferrer" : undefined}
                                      >
                                        {client.useCustomReadMoreLink && client.customReadMoreUrl ? "Visit Website" : "Read More"}
                                      </a>
                                      </div>
                                    )}
                                  </Col>
                                </Row>
                           </Container>
                           </div>
                            ))}

                        {/* this.state.clients   .map((client, key) => (
                              <div className="list-project py-5" key={key}>
                              <Container >
                                  <Row className="container-grid  ">
                                  <Col sm='4' className="">
                                  {client.desktop ? (
                                      <div className="list-project-left slick-active" data-aos="fade-right" data-aos-duration="800" data-aos-delay="0" >
                                        <div className="site-screens" >
                                          <div className="site-screen-desktop"  data-aos="fade-up" data-aos-duration="800" data-aos-delay="100" style={{ backgroundImage: `url(${laptop})` }}>
                                            <div className="site-screen-desktop-inner" style={{ backgroundImage: `url(${client.desktop})` }}>
                                            </div>
                                          </div>
                                          <div className="site-screen-mobile"  data-aos="fade-left" data-aos-duration="800" data-aos-delay="500">
                                            <div className="site-screen-mobile-bg" style={{ backgroundImage: `url(${mobile})` }}>
                                            </div>
                                            <div className="site-screen-mobile-inner" style={{ backgroundImage: `url(${client.mobile})` }}>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="client-logo-list" style={{backgroundImage:  `url(${logobg})`}}><img src={client.logo} className="img-fluid"/></div>
                                      </div>
                                      ) : (
                                        <div className="list-project-left" data-aos="fade-right" data-aos-duration="800" data-aos-delay="0" >
                                          <video className="work-video rounded shadow"  loop="loop" muted={true} poster={client.videoimg} autoPlay playsInline >
                                            <source src={client.video} type="video/webm" />
                                            <source src={client.video2} type="video/mp4" />
                                            Video not playing? <a href={client.video}>Download file</a> instead.
                                          </video>
                                          <div className="client-logo-list" style={{backgroundImage:  `url(${logobg})`}}><img src={client.logo} className="img-fluid"/></div>
                                        </div>
                                      )}

                                  </Col>
                                  <Col sm='8' className=" mb-2 mb-md-0">
                                    <div className="">
                                    <p className=" h2" data-aos="fade-left" data-aos-duration="800" data-aos-delay="100" >{client.name}</p>
                                    <p className="client-info para" data-aos="fade-left" data-aos-duration="800" data-aos-delay="200" >{client.desc}... <a href={client.url} className="text-primary">continued</a></p>
                                    <ul className="client-services">
                                    {
                                      client.services.map((service, key) =>
                                      <li data-aos="fade-left" data-aos-duration="800" data-aos-delay={300 + 100*key}>{service}</li>
                                    )
                                    }
                                    </ul>
                                    </div>

                                    <div className="mt-2">
                                    <a href={client.url}  className="btn btn-primary m-0 d-block d-md-inline-block" data-aos="zoom-in" data-aos-duration="800" data-aos-delay="100">Read Mode</a>
                                    </div>
                                  </Col>
                                </Row>
                           </Container>
                           </div>
                                  )) */}

                </section>
            </React.Fragment>
        );
    }
}

export default Work;
