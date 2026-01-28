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
    <section className="section hero" id="proximity-search-optimization">
    <Container>
    <div className="row align-items-center ">
      <div className="col-lg-6 pe-lg-5 hero-left">
        <p className="h1 title"><span>Local & Competitor</span><br/>Keyword Ranking<span className="text-primary">:</span></p>
        <p className="h2 sub-title">how do you compare<span className="text-primary">?</span></p>
      </div>
      <div className="col-lg-6 hero-right"><img className="img-fluid" data-aos="fade-left" src="/images/proximity-search-optimization/proximity-search-optimization.png"/></div>
    </div>
    </Container>
    </section>
    <section className="section service-icons" id="services">
    <Container>
      <Row className="services">
        <Col lg="4" className='single-service text-center '>
          <img className="img-fluid service-icon" src="/images/proximity-search-optimization/stand.svg"/>
          <p className="h4">Find out where <br/><span className="text-primary">you stand</span></p>
          <p className="text">Before you can begin crafting an SEO strategy, you’ll need to understand how you rank against your competitors (and other locations under the same brand umbrella) when people search for relevant keywords.</p>
        </Col>
        <Col lg="4" className='single-service text-center '>
          <img className="img-fluid service-icon" src="/images/proximity-search-optimization/granular-insights.svg"/>
          <p className="h4">Get <span className="text-primary">granular <br/> insights</span></p>
          <p className="text">Analyze your search rankings based on highly specific queries, like a given radius or local landmark. Our solution will also break down your competitors’ star ratings, review density, and more.</p>
        </Col>
        <Col lg="4" className='single-service text-center '>
          <img className="img-fluid service-icon" src="/images/proximity-search-optimization/market-research.svg"/>
          <p className="h4">Conduct <span className="text-primary">better <br/> market research</span></p>
          <p className="text">Thinking of starting a business or opening a new franchise location? Do some digging into the local competitive landscape before making your next move.</p>
        </Col>
      </Row>
    </Container>
    </section>
    <section className="section why-us" id="why-us">
    <Container>
      <Row className="align-items-center">
        <Col className="col-12 col-lg-6   why-us-left ">
          <div className="why-us-single">
            <p className=" h3">Knowledge is power<span className="text-primary">.</span></p>
            <p className=" text">Understanding how you fit into your local competitive landscape is the foundation of a high-performance SEO strategy. With this knowledge in-hand, you’ll be able to concentrate your efforts on markets where your business has room to nurture its reputation and visibility, instead of taking shots in the dark.</p>
          </div>
        </Col>
        <Col className="col-12 col-lg-6   why-us-right  ">
          <img className="img-fluid" src="/images/proximity-search-optimization/why-choose-us.png" data-aos="fade-left"/>
        </Col>
      </Row>
    </Container>

    </section>

        <section className="section numbers" id="numbers">
          <Container>
            <Row>
              <Col className="col-12 col-lg-8 offset-lg-2 text-center  ">
                <p className="h3">Brands that optimize all five proximity signals see a measurable increase in performance<span className="text-primary">.</span></p>
              </Col>
              <Col className="col-12 col-lg-10 offset-lg-1 text-center  ">
                <Row className="justify-content-center">
                  <Col xs="6" lg="4" className='single-number text-center '>
                    <p className="number text-primary">32%</p>
                    <p className="text">increase in search views</p>
                  </Col>
                  <Col xs="6" lg="4" className='single-number text-center '>
                    <p className="number text-primary">377%</p>
                    <p className="text">increase in reviews secured</p>
                  </Col>
                  <Col xs="6" lg="4" className='single-number text-center '>
                    <p className="number text-primary">44%</p>
                    <p className="text">increase in total clicks from local listings</p>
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
          <p className="h4">Monitor Performance, At-a-Glance</p>
          <p className="text">Always know where you stand with the key factors – location accuracy, reviews, local pages, citations, and local social content – that convert searches into customers.</p>
          <a href="#">PLATFORM DETAILS</a>
        </Col>
        <Col lg="6" className='single-service  '>
          <p className="h4">Track Local Keywords</p>
          <p className="text">Stay on top of your keyword performance overall or by location on the most trafficked sites from a dynamic dashboard that serves as your hub of local marketing control.</p>
        </Col>
        <Col lg="6" className='single-service  '>
          <p className="h4">See What’s Working, Fix What Isn't</p>
          <p className="text">BrandName takes the guesswork out of what’s working with a simple grade A to F, and in one-click helps you fix what isn’t working, improving your performance outcomes exponentially.</p>
          <a href="#">PROXIMITY SEARCH DASHBOARD</a>
        </Col>
        <Col lg="6" className='single-service  '>
          <p className="h4">Keep Everyone on the Same Page</p>
          <p className="text">Managing local marketing for multiple locations can be overwhelming. Share performance results with stakeholders and finally have control of your campaigns in one place.</p>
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
            <a className="all-in-one-inner active">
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
