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
      <title>Local Listings Management</title>
      <link rel='icon' href='/favicon.ico' />
    </Head>

    <Nav />
    <section className="section hero" id="listings">
    <Container>
    <div className="row align-items-center ">
      <div className="col-lg-6 pe-lg-5 hero-left">
        <p className="h1 title"><span>Listings</span><br/>Management<span className="text-primary">:</span></p>
        <p className="h2 sub-title">fully optimized virtual storefronts.</p>
      </div>
      <div className="col-lg-6 hero-right"><img className="img-fluid" data-aos="fade-left" src="/images/listings-management.png"/></div>
    </div>
    </Container>
    </section>
    <section className="section service-icons" id="services">
    <Container>
      <Row className="services">
        <Col lg="4" className='single-service text-center '>
          <img className="img-fluid service-icon" src="/images/listings/listing-accuracy.svg"/>
          <p className="h4">Prioritize <br/><span className="text-primary">listing accuracy</span></p>
          <p className="text">Upload a single set of location data and our platform will automatically create consistent listings across directories. It will also optimize each one to suit the directory’s formatting and push updates whenever you modify your source data.</p>
        </Col>
        <Col lg="4" className='single-service text-center '>
          <img className="img-fluid service-icon" src="/images/listings/rich-data.svg"/>
          <p className="h4">Boost your SEO<br/> with <span className="text-primary">rich data</span></p>
          <p className="text">Upload a single set of location data and our platform will automatically create consistent listings across directories. It will also optimize each one to suit the directory’s formatting and push updates whenever you modify your source data.</p>
        </Col>
        <Col lg="4" className='single-service text-center '>
          <img className="img-fluid service-icon" src="/images/listings/data-ownership.svg"/>
          <p className="h4">Maintain <span className="text-primary">ownership</span><br/> of your data with</p>
          <p className="text">Upload a single set of location data and our platform will automatically create consistent listings across directories. It will also optimize each one to suit the directory’s formatting and push updates whenever you modify your source data.</p>
        </Col>
      </Row>
    </Container>
    </section>
    <section className="section why-us" id="why-us">
    <Container>
      <Row className="align-items-center">
        <Col className="col-12 col-lg-6   why-us-left ">
          <div className="why-us-single">
            <p className=" h3">Why shoppers <span className="text-primary">♥</span> optimized listings.</p>
            <p className=" text">When it comes to local search, more is more. If your GMB listing is full of accurate information and glammed up with photos, posts and Q&A, visitors will trust you implicitly. They’ll also appreciate finding the same location details across various directories, instead of tumbling down a vortex of conflicting information.</p>
          </div>
          <div className="why-us-single">
            <p className=" h3">Why our customers <span className="text-primary">♥</span> optimized listings.</p>
            <p className=" text">Maintaining a properly formatted, fully-optimized fleet of listings is the key to getting found in all the right places. Search engines favor brands with robust listings that are consistent no matter where you look, since these factors speak to your integrity and authoritativeness.</p>
          </div>
        </Col>
        <Col className="col-12 col-lg-6   why-us-right  ">
          <img className="img-fluid" src="/images/listings/why-choose-us.png" data-aos="fade-left"/>
        </Col>
      </Row>
    </Container>

    </section>

    <section className="section numbers" id="numbers">
      <Container>
        <Row>
          <Col className="col-12 col-lg-8 offset-lg-2 text-center  ">
            <p className="h3">Consumers expect accurate information when deciding where to shop, dine, bank or play<span className="text-primary">.</span></p>
          </Col>
          <Col className="col-12 col-lg-10 offset-lg-1 text-center  ">
            <Row className="justify-content-center">
              <Col xs="6" lg="4" className='single-number text-center '>
                <p className="number text-primary">35%</p>
                <p className="text">local data accuracy has a 35% influence on local search rank</p>
              </Col>
              <Col xs="6" lg="4" className='single-number text-center '>
                <p className="number text-primary">80%</p>
                <p className="text">of consumers lose trust in brands due to inaccurate listing information</p>
              </Col>
              <Col xs="6" lg="4" className='single-number text-center '>
                <p className="number text-primary">71%</p>
                <p className="text">of consumers have a negative experience due to incorrect information</p>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
    <section className="section join-us" id="join-us">
      <Parallax   y={[20, -20]} tagOuter="div">
      <div className="bg-wrapper"></div>
      </Parallax>
      <Container>
        <Row className="align-items-center">
          <Col className="col-12 col-lg-7 offset-lg-5 join-us-inner">
            <p className="h1">Join us on the<br/> cutting edge<span className="text-primary">.</span></p>
            <p className="text">NearMe SEO is constantly identifying new opportunities to push even more data to our partner directories, like Google’s newly-updated fields for identifying women-led and LGBT-friendly businesses!</p>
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
            <a className="all-in-one-inner active">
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
