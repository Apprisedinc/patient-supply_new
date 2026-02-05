// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Slider from "react-slick";


// Import images;
import websiteDevelopment from '../../images/new-homepage/website-development.svg';
import seo from '../../images/new-homepage/seo.svg';
import googleAds from '../../images/new-homepage/google-ads.svg';
 
import Link from "next/link"



class Features extends Component {




    constructor(props) {
        super(props);
        this.state = {
            features : [
                { id : 1, imgUrl : seo, title : "Search Engine Optimization", description : "When patients search 'dentist near me' or 'cosmetic dentistry,' your practice needs to be found. We get you ranked in the top results.", link:"/search-engine-optimization", h3: true },
                { id : 2, imgUrl : websiteDevelopment, title : "Website Development", description : "We build conversion-driven dental websites that turn visitors into new patient appointments, regardless of their stage in the decision process.", link: "/conversion-driven-website", h3: true },

                { id : 3, imgUrl : googleAds, title : "Google PPC Ads Management", description : "Google Ads are the fastest way to fill your schedule with new patients. We manage campaigns that deliver real appointments.", link:"/google-ads-ppc-management", h3: true },
                { id : 4, imgUrl : websiteDevelopment, title : "Social Media", description : "We build trust and relationships with your community so when patients need a dentist, they think of your practice first.", link: "/social-media-management", h3: true },
                { id : 5, imgUrl : seo, title : "Content Creation", description : "We manage your social media content so you can manage your practice. 24/7 Management keeps your online presence active.", link: "/content-creation", buttonText:"Free Trial", h3: true },
                { id : 6, imgUrl : googleAds, title : "Reputation Management", description : "Patient reviews are critical for dental practices. We streamline the review generation process with our in-house software to build your reputation.", link: "#", buttonText:"Get Demo", action: this.props.action  },
            ]
        }
    }

    render() {
        const ArrowLeft = (props) => (
            <i
                {...props}
                className={"slick-arrow arrow prev-arrow mdi mdi-chevron-left"}/>
        );
    
        const ArrowRight = (props) => (
            <i
                {...props}
                className={"slick-arrow arrow next-arrow mdi mdi-chevron-right"}/>
        );
    
        var settings = {
            dots: true,
            arrows: true,
            speed: 1000,
            slidesToShow: 2,
            slidesToScroll: 1,
            infinite: false,
            initialSlide: 1,
            centerMode: false,
            centerPadding: "60px",
            className: "center",
            prevArrow: <ArrowLeft/>,
            nextArrow: <ArrowRight/>,


          responsive: [
            {
              breakpoint: 1024,
              settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
              }
            },
            {
              breakpoint: 768,
              settings: {
                initialSlide: 0,

                centerMode: false,
                centerPadding: "10px",
                slidesToShow: 1,
                slidesToScroll: 1,
              }
            },
            {
              breakpoint: 480,
              settings: {
                centerMode: false,
                centerPadding: "10px",

                slidesToShow: 1,
                slidesToScroll: 1,

              }
            }
          ]
        };


        return (
            <React.Fragment>
                <section className="section apprised-services" id="services">
                    <Container fluid>
                        <Row className="justify-content-center align-items-center">
                            <Col lg="4" className="pl-lg-5 text-white">
                                <div className="section-title mb-4 pb-2">
                                    <p className="h3  mb-4 text-uppercase">We Guarantee Leads or <br className="d-none d-lg-block"/>Your Money Back.</p>
                                    <p className="para-desc mx-auto mb-3">If we couldn't do it, we wouldn't advertise it.</p>
                                    <Link href="/book"><a className="btn btn-primary m-0 d-block d-md-inline-block ">Book a Free 15-Min Exploratory Call</a></Link>

                                </div>

                            </Col>
                            <Col lg="8" className="px-0">
                                    <Slider
                                    {...settings}
                                    ref={slider => (this.slider1 = slider)}

                                >

                            {this.state.features.map((feat, i) => { 
                                return  <div className="py-5 px-3 service-box-outer" key={i} name="ourservices">
                                <div className="service-box position-relative d-block p-4 pt-5 pb-5" >
                                    <div className="icon">
                                        <img src={feat.imgUrl} className="avatar avatar-small" alt="" />
                                    </div>
                                    {feat.h3?<h3 className="h5 text-white mt-3"><a href={feat.link || "#"} className="text-white" >{feat.title}</a></h3>:<p className="h6  mt-3"><a href={feat.link || "#"} className="text-white">{feat.title}</a></p>}
                                    <p className="text">{feat.description}</p>
                                    <a href={feat.link || "#"}><a onClick={feat.action} className={feat.buttonColor ? "btn "+feat.buttonColor+" read-more" : "btn btn-primary read-more"}>{feat.buttonText || "See Details"}</a></a>
                                </div> 
                            </div>
                            })
                            }
                        </Slider>
                            </Col>
                        </Row>
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Features;
