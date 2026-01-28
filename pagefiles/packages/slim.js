import React, { Component } from 'react';
import { Container, Row, Col } from "reactstrap";
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';
import CountUp from 'react-countup';
import ResponsiveEmbed  from 'react-responsive-embed';
import Slider from "react-slick";

import shares from '../../images/packages/shares.png';
import traffic from '../../images/packages/traffic.gif';
import business from '../../images/packages/business-icon.svg';

import slim1 from '../../images/packages/S.png';
import slim2 from '../../images/packages/L.png';
import slim3 from '../../images/packages/I.png';
import slim4 from '../../images/packages/M.png';

import arrow from '../../images/packages/arrow.png';

class FeatureDescription extends Component {
  constructor(props) {
    super(props);
    this.state = {
      slim: [
        {
          id: 1, letter: "S", img: slim1, text: "Social Media is quickly becoming one of the top most effective marketing tools. Social media allows you to connect with your customers by creating a dialogue and interaction, but most importantly, it allows you to share information. You can use your social profiles as a means of gaining access to people, providing them with information, or simply communicating with your existing customers."
        },
        {
          id: 2, letter: "L", img: slim2, text: "A Local Search Engine Optimization strategy is the best way for service based businesses to attract new customers.  With our software, we are able to rank your company at the top spot in the map packs.  We remove human error by allowing our automous software to work day and night, 24/7 to rank your company."
        },
        {
          id: 3, letter: "I", img: slim3, text: "Integrating current and new systems is always a challenge. Thats why we created our client dashboard.  Which allows you to  access your analytics, website and our 24/7 support system. Leaving you without a doubt, that we are generating you new leads by providing you with all the tools your business needs to be successful."
        },
        {
          id: 4, letter: "M", img: slim4, text: "Internet browsing & searches are primarily done on smart phones. Over 93% to be exact, thats why we take the mobile first approach. Creating systems that work for you & your customers by optimizing your website for mobile devices. We are masters of web design & development, if you don't believe us, checkout our case studies."
        },
      ],
      activeId: 0,
      nav1: null,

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
      var settings = {
            dots: true,
            arrows: false,
            speed: 500,
            slidesToShow: 1,
            slidesToScroll: 1,
            initialSlide: 0,
            infinite: true,
            afterChange: (current, next) =>
            this.setState(state => ({ activeId: current })),

            responsive: [
              {
                breakpoint: 480,
                settings: {
                  slidesToShow: 1,
                  slidesToScroll: 1,
                  initialSlide: 1,

                }
              }
            ]
          };


        return (
            <React.Fragment><ParallaxProvider>
            <section className=" pt-0 section overflow-hidden slim-section">
            <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="200" className="circle"></div>
            <Container className=" mt-0 mt-md-0  ">
                <Row className="align-items-center">
                <Col xs={{size: 12, order:1}}>
                    <div className=" position-relative text-center pb-md-5 mb-1 mb-md-2">
                      <p className="h1 pb-0 m-0 text-uppercase text-center" >Our <span className="text-primary">Proven</span> System</p>
                      <img src={arrow} data-aos="fade-down" data-aos-duration="800" data-aos-delay="0" />
                    </div>
                </Col>

                  <Col className="mt-md-4 pt-2 mt-lg-0 pt-lg-0 slim-right" lg={{size: 6, order: 3}} xs={{size: 12, order:2}}>
                      <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="300" className="circle"></div>
                      <div className="section-title ml-lg-4">
                          <p className="h1 mb-3 text-uppercase" ><span className="text-primary">SLIM</span> Model</p>
                           <p className="slim-text  my-3 " >SLIM is an acronym for Social+Local+Integrated+Mobile marketing and it is Apprised Marketing’s proprietary method of ensuring client success. The SLIM model takes advantage of the latest consumer data to allow your business to hit all aspects of digital marketing in one plan. We take it a step further and provide you a client portal in which you have access to analytics, support system and a website dashboard.</p>
                      </div>
                  </Col>
                  <Col lg={{size: 6, order: 2}} xs={{size: 12, order:3}} className="slim-left" >
                        <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="400" className="circle"></div>
                        <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="300" className="circle2"></div>
                        <div className=" position-relative rounded overflow-hidden">


                          <ResponsiveEmbed src='https://www.youtube.com/embed/Rs88tM9ZGwY' allowfullscreen />

                        </div>
                  </Col>


                </Row>
             <Row className="align-items-center mt-5 slim-letters">
                  <Col md={{size: 8, offset: 2, order: 1}} xs={{size: 12, order:1}}>
                      <div className=" position-relative">
                        <p className="h2 slim-meaning mb-3 text-center">What Does <span className="text-primary">S.L.I.M.</span> Mean?</p>
                      </div>
                  </Col>
                  </Row>
                  <Row className=" my-3 slim-letters">
                  <Col md={{size: 8, offset:2, order: 2}} xs={{size: 12, order:2}}  data-aos="zoom-in" data-aos-duration="500" data-aos-delay="0"  className="pb-3 border-bottom">
                      <div className="slim-letters-left float-right">
                        <div  data-key={0}  className={ this.state.activeId === 0 ? "active slim-letter" : "slim-letter"  }    onClick={ this.handleClick.bind(this,0)} >
                          S
                        </div>
                        <div className="slim-arrow">
                          >
                        </div>
                        <div data-key={1}  className={ this.state.activeId === 1 ? "active slim-letter" : "slim-letter"  }    onClick={ this.handleClick.bind(this,1)} >
                          L
                        </div>
                        <div  className="slim-arrow">
                        >
                        </div>
                        <div  data-key={2}  className={ this.state.activeId === 2 ? "active slim-letter" : "slim-letter"  }    onClick={ this.handleClick.bind(this,2)} >
                          I
                        </div>
                        <div className="slim-arrow">
                        >
                        </div>
                        <div  data-key={3}  className={ this.state.activeId === 3 ? "active slim-letter" : "slim-letter"  }    onClick={ this.handleClick.bind(this,3)} >
                          M
                        </div>
                      </div>
                      </Col>

                    <Col md={{size: 8, offset:2, order: 2}} xs={{size: 12, order:2}} className="my-2 px-md-4 slim-slides">
                      <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="200" className="circle"></div>
                      <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="400" className="circle2"></div>
                      <Slider
                            {...settings}
                            ref={slider => (this.slider1 = slider)}


                        >
                            {
                              this.state.slim.map((slim, key) =>
                            <div className="px-2 position-relative text-center" key={slim.id}>
                              <img className="img-fluid mt-3 rounded" src={slim.img} />
                              <p className="slim-text mt-3 " >{slim.text}</p>
                            </div>
                            )
                        }
                      </Slider>
                    </Col>


                </Row>
              </Container>
            </section>
            </ParallaxProvider></React.Fragment>
        );
    }
}

export default FeatureDescription;
