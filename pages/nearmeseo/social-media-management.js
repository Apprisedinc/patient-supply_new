import React from 'react';
import Head from 'next/head';
import Nav from '../../components/nearmeseo/nav';
import Footer from '../../components/nearmeseo/footer';
import Clients from '../../components/nearmeseo/services/clients';
import Contact from '../../components/nearmeseo/homepage/contact';
import { Parallax } from 'react-scroll-parallax';
import Link from 'next/link';
import { Container, Row, Col,  Form, FormControl, Button } from 'reactstrap';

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
      <title>Social Media Management</title>
      <link rel='icon' href='/favicon.ico' />
    </Head>

    <Nav />
    <section className="section hero" id="social-media-management">
    <Container>
    <div className="row align-items-center ">
      <div className="col-lg-6 pe-lg-5 hero-left">
        <p className="h1 title"><span>Social Media</span><br/>Management<span className="text-primary">:</span></p>
        <p className="h2 sub-title">juggle it all without breaking a sweat.</p>
      </div>
      <div className="col-lg-6 hero-right"><img className="img-fluid" data-aos="fade-left" src="/images/social-media-management/social-media-management.png"/></div>
    </div>
    </Container>
    </section>
    <section className="section service-icons" id="services">
    <Container>
      <Row className="services">
        <Col lg="4" className='single-service text-center '>
          <img className="img-fluid service-icon" src="/images/social-media-management/single-login.svg"/>
          <p className="h4">Keep it simple <br/>with a <span className="text-primary">single login</span></p>
          <p className="text">No need to remember a dozen different usernames and passwords: use our intuitive dashboard to create, manage, and schedule unlimited posts for all of your social media platforms.</p>
        </Col>
        <Col lg="4" className='single-service text-center '>
          <img className="img-fluid service-icon" src="/images/social-media-management/multiple-pages.svg"/>
          <p className="h4">Publish <span className="text-primary">one post</span><br/>to <span className="text-primary">multiple pages</span></p>
          <p className="text">We love a “one and done” solution! Our platform lets you upload a single social post for all of your locations, then customizes the post accordingly and publishes it to each respective page.</p>
        </Col>
        <Col lg="4" className='single-service text-center '>
          <img className="img-fluid service-icon" src="/images/social-media-management/responsiveness.svg"/>
          <p className="h4">Ramp up <br/>your <span className="text-primary">responsiveness</span></p>
          <p className="text">Once the post comments and direct messages start rolling in, you can moderate and respond to each one using – you guessed it – the very same platform.</p>
        </Col>
      </Row>
    </Container>
    </section>
    <section className="section service-list social" id="services-2">
    <Container>
      <Row className="services">
        <Col lg="6" className='single-service  '>
          <p className="h4">Hyper Localized Content</p>
          <p className="text">When shoppers access your custom-branded location map, it will automatically display your stores that are closest to them thanks to geolocation technology.</p>
          <a href="#">SOCIAL AMPLIFIER</a>
        </Col>
        <Col lg="6" className='single-service  '>
          <p className="h4">National Reach, Local Authenticity</p>
          <p className="text">Get customers’ attention with more relevant earned-media, curated to their nearest location with competitive keywords and dynamic fields that localize copy and promotions across sites like Google, Facebook, Instagram, and Twitter.</p>
          <a href="#">SOCIAL AMPLIFIER</a>
        </Col>
        <Col lg="6" className='single-service  '>
          <p className="h4">Local Engagement, Better ROI</p>
          <p className="text">Only NearMe SEO allows you to create truly location-specific, geo-targeted Facebook and Instagram ads at scale, which are proven to drive higher engagement, at a lower cost.</p>
          <a href="#">PAID MEDIA MANAGER</a>
        </Col>
        <Col lg="6" className='single-service  '>
          <p className="h4">Get the Whole Team Involved</p>
          <p className="text">NearMe SEO simplifies campaigns for local operators who may not have the expertise or resources to run brand-compliant campaigns on their own. Customize by role, build pre-approved campaign templates for easy distribution and ensure compliance with workflow approvals.</p>
        </Col>
      </Row>
    </Container>
    </section>

    <section className="section numbers" id="numbers">
      <Container>
        <Row>
          <Col className="col-12 col-lg-8 offset-lg-2 text-center  ">
            <p className="h3">Consumers want content and ads specific to their city or surroundings when surfing social sites<span className="text-primary">.</span></p>
          </Col>
          <Col className="col-12 col-lg-10 offset-lg-1 text-center  ">
            <Row className="justify-content-center">
              <Col xs="6" lg="4" className='single-number text-center '>
                <p className="number text-primary">8%</p>
                <p className="text">local social signals have an 8% influence on local search rank</p>
              </Col>
              <Col xs="6" lg="4" className='single-number text-center '>
                <p className="number text-primary">85%</p>
                <p className="text">of mobile consumer engagement is with location-based content</p>
              </Col>
              <Col xs="6" lg="4" className='single-number text-center '>
                <p className="number text-primary">87%</p>
                <p className="text">of consumers take an action after seeing a location-specific message</p>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
    <section className="section join-us" id="join-us">
      <Parallax   y={[20, -20]} tagOuter="div">
      <div className="bg-wrapper" style={{"backgroundImage":"url(/images/social-media-management/join-us.jpg)"}}></div>
      </Parallax>
      <Container>
        <Row className="align-items-center">
          <Col className="col-12 col-lg-7 offset-lg-5 join-us-inner">
            <p className="h1">Creativity is a team sport – and we brought jerseys<span className="text-primary">.</span></p>
            <p className="text">Hitting a creative wall? Let’s break it down together. When you work with NearMe SEO, you’ll have daily content suggestions sent straight to your inbox, plus trending topic updates tailored to your specific location.</p>
          </Col>
        </Row>
      </Container>
    </section>
    <section className="section all-in-one" id="all-in-one">
    <Container>
      <Row>
        <Col className="col-12 col-lg-6 offset-lg-3 text-center mb-2 ">
          <p className="h3">The All-In-One Platform for Localized Marketing at Scale.</p>
        </Col>
      </Row>
      <Row className="all-in-one-blocks">
        <Col xs="6" md="4" lg="2" className='text-center mb-3'>
          <Link href="/proximity-search-optimization">
            <a className="all-in-one-inner ">
              <p className="h5">Proximity Search Optimization</p>
              <img className="img-fluid all-in-one-img" src="/images/listings/proximity.svg" />
            </a>
          </Link>
        </Col>
        <Col xs="6" md="4" lg="2" className='text-center mb-3'>
          <Link href="/listings-management">
            <a className="all-in-one-inner">
              <p className="h5">Local Business Listings</p>
              <img className="img-fluid all-in-one-img" src="/images/listings/local-business-listings.svg" />
            </a>
          </Link>
        </Col>
        <Col xs="6" md="4" lg="2" className='text-center mb-3'>
          <Link href="/local-pages">
            <a className="all-in-one-inner ">
              <p className="h5">Location Pages</p>
              <img className="img-fluid all-in-one-img" src="/images/listings/location-pages.svg" />
            </a>
          </Link>
        </Col>
        <Col xs="6" md="4" lg="2" className='text-center mb-3'>
          <Link href="/reputation-management">
            <a className="all-in-one-inner ">
              <p className="h5">Reviews & Reputation</p>
              <img className="img-fluid all-in-one-img" src="/images/listings/reviews-reputation.svg" />
            </a>
          </Link>
        </Col>
        <Col xs="6" md="4" lg="2" className='text-center mb-3'>
          <Link href="/social-media-management">
            <a className="all-in-one-inner active">
              <p className="h5">Local Social</p>
              <img className="img-fluid all-in-one-img" src="/images/listings/local-social.svg" />
            </a>
          </Link>
        </Col>
        <Col xs="6" md="4" lg="2" className='text-center mb-3'>
          <Link href="/insights-reporting">
            <a className="all-in-one-inner ">
              <p className="h5">Insights & Reporting</p>
              <img className="img-fluid all-in-one-img" src="/images/listings/insights-reporting.svg" />
            </a>
          </Link>
        </Col>
      </Row>
    </Container>
    </section>

    <Clients />
    <Contact />
    <Footer />

  </div>
)}

 }

export default Home
