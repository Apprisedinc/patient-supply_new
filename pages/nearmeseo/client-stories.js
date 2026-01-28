import React from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Nav from '../../components/nearmeseo/nav'
import Footer from '../../components/nearmeseo/footer'
import Contact from '../../components/nearmeseo/homepage/contact'
import Clients from '../../components/nearmeseo/services/clients2'
import { Parallax } from 'react-scroll-parallax';
import ClientNumbers from '../../components/nearmeseo/homepage/client-numbers'


import { Container, Row, Col,  Form, FormControl, Button } from 'reactstrap'

class Home extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      activeTab: 1,
    }
  }
  switchTabs() {
    if(this.state.activeTab==1) {
      this.setState({activeTab:2})
    }
    else {
      this.setState({activeTab:1});
    }
  }
  render() {
    var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
  };

    return (
  <div className="nearmeseo">
    <Head>
      <title>Marketers</title>
      <link rel='icon' href='/favicon.ico' />
    </Head>

    <Nav />
    <section className="section hero" id="client-stories">
    <Container>
    <div className="row align-items-center ">
      <div className="col-lg-7 hero-left">
        <p className="h1 title"><span>Buffalo Pizza Finds Perfect</span><br/>Ingredients for Local Digital Marketing Engagement<span className="text-primary">:</span></p>
        <p className="pe-lg-5 mt-3">To increase local search visibility, maximize return on local ad spend, and simplify marketing at the corporate and franchise level, Buffalo Pizza turned to NearMe SEO.</p>
        <Button color="secondary" className="mt-2" size="lg" outline>Read Story</Button>
      </div>
      <div className="col-lg-5 hero-right"><img className="img-fluid" data-aos="fade-left" src="/images/client-stories/client-stories.png"/></div>
    </div>
    </Container>
    </section>
    <Clients/>
    <section className="section stories " id="stories">
    <Container>
      <Row className="">
        <Col md="6" lg="3" className=''>
          <div className="story-box">
            <div className="story-box-top" style={{backgroundImage:"url(/images/clients/nzlabs.jpg)"}}>
              <img className="logo" src="/images/clients/nzlabs.png"/>
            </div>
            <div className="story-box-main">
              <div className="h6 mb-2 story-box-title">NZ Labs Lorem ipsum dolor sit amet, consectetur adipiscing elit</div>
              <div className="story-box-bottom">Category</div>
            </div>
          </div>
        </Col>
        <Col md="6" lg="3" className=''>
          <div className="story-box">
            <div className="story-box-top" style={{backgroundImage:"url(/images/clients/buffaloautoskins.jpg)"}}>
              <img className="logo" src="/images/clients/buffaloautoskins-logo.png"/>
            </div>
            <div className="story-box-main">
              <div className="h6 mb-2 story-box-title">Buffalo Auto Skins Lorem ipsum dolor sit amet, consectetur adipiscing elit</div>
              <div className="story-box-bottom">Category</div>
            </div>
          </div>
        </Col>
        <Col md="6" lg="3" className=''>
          <div className="story-box">
            <div className="story-box-top" style={{backgroundImage:"url(/images/clients/buffalosbestflooring.jpg)"}}>
              <img className="logo" src="/images/clients/buffalosbestflooring.png"/>
            </div>
            <div className="story-box-main">
              <div className="h6 mb-2 story-box-title">Buffalo's Best Flooring Lorem ipsum dolor sit amet, consectetur adipiscing elit</div>
              <div className="story-box-bottom">Category</div>
            </div>
          </div>
        </Col>
        <Col md="6" lg="3" className=''>
          <div className="story-box">
            <div className="story-box-top" style={{backgroundImage:"url(/images/clients/freshwallpaint.jpg)"}}>
              <img className="logo" src="/images/clients/freshwallpaint.png"/>
            </div>
            <div className="story-box-main">
              <div className="h6 mb-2 story-box-title">FreshWallPaint Lorem ipsum dolor sit amet, consectetur adipiscing elit</div>
              <div className="story-box-bottom">Category</div>
            </div>
          </div>
        </Col>
        <Col md="6" lg="3" className=''>
          <div className="story-box">
            <div className="story-box-top" style={{backgroundImage:"url(/images/clients/nzlabs.jpg)"}}>
              <img className="logo" src="/images/clients/nzlabs.png"/>
            </div>
            <div className="story-box-main">
              <div className="h6 mb-2 story-box-title">NZ Labs Lorem ipsum dolor sit amet, consectetur adipiscing elit</div>
              <div className="story-box-bottom">Category</div>
            </div>
          </div>
        </Col>
        <Col md="6" lg="3" className=''>
          <div className="story-box">
            <div className="story-box-top" style={{backgroundImage:"url(/images/clients/buffaloautoskins.jpg)"}}>
              <img className="logo" src="/images/clients/buffaloautoskins-logo.png"/>
            </div>
            <div className="story-box-main">
              <div className="h6 mb-2 story-box-title">Buffalo Auto Skins Lorem ipsum dolor sit amet, consectetur adipiscing elit</div>
              <div className="story-box-bottom">Category</div>
            </div>
          </div>
        </Col>
        <Col md="6" lg="3" className=''>
          <div className="story-box">
            <div className="story-box-top" style={{backgroundImage:"url(/images/clients/buffalosbestflooring.jpg)"}}>
              <img className="logo" src="/images/clients/buffalosbestflooring.png"/>
            </div>
            <div className="story-box-main">
              <div className="h6 mb-2 story-box-title">Buffalo's Best Flooring Lorem ipsum dolor sit amet, consectetur adipiscing elit</div>
              <div className="story-box-bottom">Category</div>
            </div>
          </div>
        </Col>
        <Col md="6" lg="3" className=''>
          <div className="story-box">
            <div className="story-box-top" style={{backgroundImage:"url(/images/clients/freshwallpaint.jpg)"}}>
              <img className="logo" src="/images/clients/freshwallpaint.png"/>
            </div>
            <div className="story-box-main">
              <div className="h6 mb-2 story-box-title">FreshWallPaint Lorem ipsum dolor sit amet, consectetur adipiscing elit</div>
              <div className="story-box-bottom">Category</div>
            </div>
          </div>
        </Col>
        <Col md="6" lg="3" className=''>
          <div className="story-box">
            <div className="story-box-top" style={{backgroundImage:"url(/images/clients/nzlabs.jpg)"}}>
              <img className="logo" src="/images/clients/nzlabs.png"/>
            </div>
            <div className="story-box-main">
              <div className="h6 mb-2 story-box-title">NZ Labs Lorem ipsum dolor sit amet, consectetur adipiscing elit</div>
              <div className="story-box-bottom">Category</div>
            </div>
          </div>
        </Col>
        <Col md="6" lg="3" className=''>
          <div className="story-box">
            <div className="story-box-top" style={{backgroundImage:"url(/images/clients/buffaloautoskins.jpg)"}}>
              <img className="logo" src="/images/clients/buffaloautoskins-logo.png"/>
            </div>
            <div className="story-box-main">
              <div className="h6 mb-2 story-box-title">Buffalo Auto Skins Lorem ipsum dolor sit amet, consectetur adipiscing elit</div>
              <div className="story-box-bottom">Category</div>
            </div>
          </div>
        </Col>
        <Col md="6" lg="3" className=''>
          <div className="story-box">
            <div className="story-box-top" style={{backgroundImage:"url(/images/clients/buffalosbestflooring.jpg)"}}>
              <img className="logo" src="/images/clients/buffalosbestflooring.png"/>
            </div>
            <div className="story-box-main">
              <div className="h6 mb-2 story-box-title">Buffalo's Best Flooring Lorem ipsum dolor sit amet, consectetur adipiscing elit</div>
              <div className="story-box-bottom">Category</div>
            </div>
          </div>
        </Col>
        <Col md="6" lg="3" className=''>
          <div className="story-box">
            <div className="story-box-top" style={{backgroundImage:"url(/images/clients/freshwallpaint.jpg)"}}>
              <img className="logo" src="/images/clients/freshwallpaint.png"/>
            </div>
            <div className="story-box-main">
              <div className="h6 mb-2 story-box-title">FreshWallPaint Lorem ipsum dolor sit amet, consectetur adipiscing elit</div>
              <div className="story-box-bottom">Category</div>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
    </section>

    <section className="section quote " id="quote">
    <Container>
      <Row className="justify-content-center">
        <Col lg="8" className='  '>
          <div className="quote-box">
            <div className="quote-box-top">
              <img className="top-icon" src="/images/quote.svg"/>
              <div className="line"/>
            </div>
            <div className="quote-box-quote">Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</div>
            <div className="quote-box-bottom">
              <div className="line"/>
              <div className="info">
                <div className="h5 mb-2">Name Lastname</div>
                <div className="text">Director of Marketing</div>
              </div>
              <img className="logo" src="/images/clients/arete-logo.png"/>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
    </section>
    <Contact />
    <Footer />

  </div>
)}

 }

export default Home
