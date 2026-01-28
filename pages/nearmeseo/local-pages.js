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
      <title>Locator & Local Pages</title>
      <link rel='icon' href='/favicon.ico' />
    </Head>

    <Nav />
    <section className="section hero" id="local-pages">
    <Container>
    <div className="row align-items-center ">
      <div className="col-lg-6 pe-lg-5 hero-left">
        <p className="h1 title"><span>Locator &</span><br/>Local Pages<span className="text-primary">:</span></p>
        <p className="h2 sub-title">put your brand on the map.</p>
      </div>
      <div className="col-lg-6 hero-right"><img className="img-fluid" data-aos="fade-left" src="/images/local-pages/local-pages.png"/></div>
    </div>
    </Container>
    </section>
    <section className="section service-list" id="services-2">
    <Container>
      <Row className="services">
        <Col lg="6" className='single-service  '>
          <p className="h4">Lead the way with <span className="text-primary">geo-location</span></p>
          <p className="text">When shoppers access your custom-branded location map, it will automatically display your stores that are closest to them thanks to geolocation technology.</p>
        </Col>
        <Col lg="6" className='single-service  '>
          <p className="h4">Showcase your <span className="text-primary">live inventory</span></p>
          <p className="text">Transform each store’s location page into a live, browse-able product catalog with local inventory. Our API will refresh your inventory at least once every 24 hours.</p>
        </Col>
        <Col lg="6" className='single-service  '>
          <p className="h4">Build better <span className="text-primary">local pages</span></p>
          <p className="text">Spoil your visitors with all the store info they’ll never need, including hours of operation, directions, services offered, social media links, a “call” button, reviews, and more.</p>
        </Col>
        <Col lg="6" className='single-service  '>
          <p className="h4">Double down on convenience with  <span className="text-primary">BOPIS</span></p>
          <p className="text">With BOPIS (buy online, pick up in-store), everybody wins: shoppers get to place their order online and scoop it up at their local shop, and retailers save on shipping costs.</p>
        </Col>
      </Row>
    </Container>
    </section>
    <section className="section why-us" id="why-us">
    <Container>
      <Row className="align-items-center">
        <Col className="col-12 col-lg-6   why-us-left ">
          <div className="why-us-single">
            <p className=" h3">Why shoppers <span className="text-primary">♥</span> our locator.</p>
            <p className=" text">If a customer makes it to your store locator page, they’re already primed to buy. A feature-rich locator and detailed local pages help pave a smooth path to purchase, giving shoppers the exact information they need to seal the deal.</p>
          </div>
          <div className="why-us-single">
            <p className=" h3">Why our customers <span className="text-primary">♥</span> our locator.</p>
            <p className=" text">Instead of providing a ho-hum map with nothing more than a dropped pin and a phone number, customers can use our platform to bling out their store locators while centralizing all of their location data under one roof.</p>
          </div>
        </Col>
        <Col className="col-12 col-lg-6   why-us-right  ">
          <img className="img-fluid" src="/images/local-pages/why-choose-us.png" data-aos="fade-left"/>
        </Col>
      </Row>
    </Container>

    </section>

    <section className="section numbers" id="numbers">
      <Container>
        <Row>
          <Col className="col-12 col-lg-8 offset-lg-2 text-center  ">
            <p className="h3">Consumers that need to purchase local products or services turn to search. Location pages help them find you<span className="text-primary">.</span></p>
          </Col>
          <Col className="col-12 col-lg-10 offset-lg-1 text-center  ">
            <Row className="justify-content-center">
              <Col xs="6" lg="4" className='single-number text-center '>
                <p className="number text-primary">21%</p>
                <p className="text">local webpage signals have a 21% influence on local SEO rank</p>
              </Col>
              <Col xs="6" lg="4" className='single-number text-center '>
                <p className="number text-primary">46%</p>
                <p className="text">of all Google searches are seeking local information</p>
              </Col>
              <Col xs="6" lg="4" className='single-number text-center '>
                <p className="number text-primary">88%</p>
                <p className="text">of local searches lead to a call or visit within 24hrs</p>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
    <section className="section join-us" id="join-us" >
      <Parallax   y={[20, -20]} tagOuter="div">
      <div className="bg-wrapper" style={{"backgroundImage":"url(/images/local-pages/join-us.jpg)"}}></div>
      </Parallax>
      <Container>
        <Row className="align-items-center">
          <Col className="col-12 col-lg-7 offset-lg-5 join-us-inner">
            <p className="h1">Our solutions are always<br/> SEO-first<span className="text-primary">.</span></p>
            <p className="text">Not only are NearMe SEO’s location maps and local pages designed to mirror your branding and website, but they’re also SEO-friendly and optimized for mobile. You should never have to choose between form and function!</p>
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
            <a className="all-in-one-inner active">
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
