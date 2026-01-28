import React from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Nav from '../../components/nearmeseo/nav'
import Footer from '../../components/nearmeseo/footer'
import Contact from '../../components/nearmeseo/homepage/contact'
import { Parallax } from 'react-scroll-parallax';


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
      <title>Services & Support </title>
      <link rel='icon' href='/favicon.ico' />
    </Head>

    <Nav />
    <section className="section hero" id="services-support">
    <Container>
    <div className="row align-items-center ">
      <div className="col-lg-7 pe-lg-5 hero-left">
        <p className="h1 title"><span>Your Success is Our</span><br/>Number One Concern<span className="text-primary">:</span></p>
        <p className="pe-lg-5">At NearMe SEO, one of our greatest strengths is something you truly can’t find anywhere else: our all-star team! Every member brings years of prior experience to the table, combining the very best of what they’ve learned in past roles to create a perfectly balanced recipe for success.</p>
      </div>
      <div className="col-lg-5 hero-right"><img className="img-fluid" data-aos="fade-left" src="/images/services-support/services-support.png"/></div>
    </div>
    </Container>
    </section>
    <section className="section professional-services" id="professional-services">
    <Container>
      <Row>
        <Col className="col-12 col-lg-6 offset-lg-3 text-center  ">
          <p className="h3">Professional Services & Implementation</p>
          <p className="">Start achieving ROI faster with our trusted professional services teams. Onboarding and implementation packages align to our platform and are designed to support your success every step of the way.</p>
        </Col>
      </Row>

      <div className="professional-services-list">
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:2}}>
            <div className="professional-services-image right-image" data-aos="fade-left">
              <img className="main-image img-fluid" src="/images/services-support/account-management.jpg" />
            </div>
          </Col>
          <Col className="professional-services-text" xs={{size:12, order:2}} lg={{size:6, order:1}}>
            <p className="h3">Account management <span className="text-primary">with heart</span></p>
            <p className="">We blend the convenience of a dedicated account manager with the warmth of a team that’s always willing to lend a hand. Each client gets a single point of contact to streamline day-to-day communications, and we’ll pull in specialists from other departments as soon as extra support is required.</p>
          </Col>
        </Row>
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:1}}>
            <div className="professional-services-image" data-aos="fade-left">
              <img className="main-image img-fluid" src="/images/services-support/right-plan.jpg" />
            </div>
          </Col>
          <Col className="professional-services-text" xs={{size:12, order:2}} lg={{size:6, order:2}}>
            <p className="h3">A plan that feels <span className="text-primary">just right</span></p>
            <p className="">Please feel free to go full Goldilocks on us: we’re serious about customization, and are fully equipped to create a package that’s uniquely you. Whether you need a basic SEO tune-up or the whole nine yards, we can mix-and-match our solutions on the most granular level.</p>
          </Col>
        </Row>
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:2}}>
            <div className="professional-services-image right-image" data-aos="fade-left">
              <img className="main-image img-fluid" src="/images/services-support/powerful-api.jpg" />
            </div>
          </Col>
          <Col className="professional-services-text" xs={{size:12, order:2}} lg={{size:6, order:1}}>
            <p className="h3">An incredibly <span className="text-primary">powerful API</span></p>
            <p className="">Want to make sure your online business info is 100% up-to-date? Need to connect to a niche industry directory? Our API takes care of that (and much more) for you. Think of it as your (literal) key to the city, linking you to the most important directories on the market and making sure local shoppers can trust the info you provide.</p>
          </Col>
        </Row>
      </div>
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
    <section className="section no-padding" id="directory">
    <Container>
    <div className="row align-items-center">
      <div className="col-lg-4 offset-lg-4  text-center">
        <Parallax className="directions-img" y={[-25, 30]} tagOuter="figure">
        <img className=" img-fluid" src="/images/directions.png"/>
        </Parallax>
        <p className="h3">From niche industry directories to heavy-hitters like Google and Yelp, we’ll make sure you get found.</p>
        <Button color="secondary" size="lg" block>OUR DIRECTORY PARTNERS</Button>
      </div>
    </div>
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
            <a className="all-in-one-inner">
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
    <Contact />
    <Footer />

  </div>
)}

 }

export default Home
