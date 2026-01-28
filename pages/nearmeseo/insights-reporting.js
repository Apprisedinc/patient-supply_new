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
      <title>Insights & Reporting </title>
      <link rel='icon' href='/favicon.ico' />
    </Head>

    <Nav />
    <section className="section hero" id="insights-reporting">
    <Container>
    <div className="row align-items-center ">
      <div className="col-lg-6 pe-lg-5 hero-left">
        <p className="h1 title"><span>Turn</span><br/>Insights Into Action:<span className="text-primary">:</span></p>
        <p className="h6 mt-3 sub-title">NearMe SEO helps marketers measure and optimize local digital marketing efforts from one platform, revealing the right mix needed to drive growth and prioritize how you spend your time and resources.</p>
        <Button color="secondary" className="mt-4" size="lg" outline>SEE A LIVE DEMO</Button>
      </div>
      <div className="col-lg-6 hero-right"><img className="img-fluid" data-aos="fade-left" src="/images/insights-reporting/insights-reporting.png"/></div>
    </div>
    </Container>
    </section>
        <section className="section numbers" id="numbers">
          <Container>
            <Row>
              <Col className="col-12 col-lg-8 offset-lg-2 text-center  ">
                <p className="h3">It's critical for consumer brands to know what's working across all their locations<span className="text-primary">.</span></p>
              </Col>
              <Col className="col-12 col-lg-10 offset-lg-1 text-center  ">
                <Row className="justify-content-center">
                  <Col xs="6" lg="4" className='single-number text-center '>
                    <p className="number text-primary">98%</p>
                    <p className="text">of marketers believe analytics are essential to understanding customers</p>
                  </Col>
                  <Col xs="6" lg="4" className='single-number text-center '>
                    <p className="number text-primary">68%</p>
                    <p className="text">of business leaders say local marketing is critical to profitability & growth</p>
                  </Col>
                  <Col xs="6" lg="4" className='single-number text-center '>
                    <p className="number text-primary">20%</p>
                    <p className="text">of marketing spend is saved by having integrated marketing & analytics</p>
                  </Col>
                </Row>
              </Col>
            </Row>
          </Container>
        </section>
    <section className="section service-list social" id="services-2">
    <Container>
      <Row className="services">
        <Col lg="6" className='single-service  '>
          <p className="h4">Know Where You Stand</p>
          <p className="text">The Proximity Search Optimization Dashboard helps multi-location businesses easily monitor and manage performance, with a simple grade A to F, across thousands of locations to optimize local digital marketing and drive more business.</p>
          <a href="#">PROXIMITY OPTIMIZATION DASHBOARD</a>
        </Col>
        <Col lg="6" className='single-service  '>
          <p className="h4">Track Your Local Ranking</p>
          <p className="text">Analyze what's working and what's not with listings, keywords, branded and non-branded search engine rankings, page and listing health, network errors and listing discrepancies, and visitor actions.</p>
        </Col>
        <Col lg="6" className='single-service  '>
          <p className="h4">Location-Based Insights</p>
          <p className="text">Uncover trends from across the sites, search engines and navigation systems that matter with activity reports on foot traffic, clicks to call, clicks for directions, clicks to web, and online/offline orders for any location or group of locations. MomentFeed also offers custom reporting capabilities to expand your view.</p>
          <a href="#">CUSTOM REPORTING</a>
        </Col>
        <Col lg="6" className='single-service  '>
          <p className="h4">Analyze Customer Sentiment</p>
          <p className="text">NearMe SEO’s sentiment analysis dashboard makes it easier for marketers to get direct insight into the root causes of poor customer reviews and ratings by location. It goes deep to deliver industry-specific insight and contextual accuracy – all at-a-glance and at scale.</p>
        </Col>
      </Row>
    </Container>
    </section>
    <section className="section quote" id="quote">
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
            <a className="all-in-one-inner ">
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
            <a className="all-in-one-inner ">
              <p className="h5">Local Social</p>
              <img className="img-fluid all-in-one-img" src="/images/listings/local-social.svg" />
            </a>
          </Link>
        </Col>
        <Col xs="6" md="4" lg="2" className='text-center mb-3'>
          <Link href="/insights-reporting">
            <a className="all-in-one-inner active">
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
