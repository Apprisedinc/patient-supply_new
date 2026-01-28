import React from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Nav from '../../components/nearmeseo/nav'
import Footer from '../../components/nearmeseo/footer'
import Contact from '../../components/nearmeseo/homepage/contact'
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
    <section className="section hero" id="marketers">
    <Container>
    <div className="row align-items-center ">
      <div className="col-lg-7 hero-left">
        <p className="h1 title"><span>Multi-location Business</span><br/>Marketing Made Easy<span className="text-primary">:</span></p>
        <p className="pe-lg-5">As a multi-location marketer, you need to ensure your brand’s digital footprint results in measurable ROI and impact on the business. That can be a challenge, when you oversee a variety of digital channels across hundreds or even thousands of locations.</p>
      </div>
      <div className="col-lg-5 hero-right"><img className="img-fluid" data-aos="fade-left" src="/images/marketers/marketers.png"/></div>
    </div>
    </Container>
    </section>
    <section className="section industry-tabs" id="industry-tabs">
    <Container>
      <Row>
        <Col className="col-12 col-lg-10 offset-lg-1 text-center  ">
          <p className="h3">NearMe SEO Helps Multi-location Marketers Drive Brand Visibility, Foot Traffic, and Revenue</p>
        </Col>
      </Row>
      <div className="tabs-switcher-wrap">
        <div className={this.state.activeTab==1?"tabs-switcher active":"tabs-switcher"} onClick={()=>this.setState({activeTab:1})}>MARKETING LEADERSHIP</div>
        <div className={this.state.activeTab==2?"tabs-switcher active":"tabs-switcher"} onClick={()=>this.setState({activeTab:2})}>DIGITAL MARKETERS</div>
        <div className={this.state.activeTab==3?"tabs-switcher active":"tabs-switcher"} onClick={()=>this.setState({activeTab:3})}>SOCIAL MEDIA MANAGERS</div>
        <div className={this.state.activeTab==4?"tabs-switcher active":"tabs-switcher"} onClick={()=>this.setState({activeTab:4})}>STORE OPERATORS</div>
      </div>

      <div className={this.state.activeTab==1?"industry-tab-item":"industry-tab-item d-none "}>
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:1}}>
            <div className="industry-tab-image" data-aos="fade-left">
              <img className="main-image img-fluid" src="/images/marketers/marketing-leadership.jpg" />
              <Parallax  x={[-15, 0]} tagOuter="div">
              <img className="second-image img-fluid" src="/images/marketers/marketing-leadership.png" />
              </Parallax>
            </div>
          </Col>
          <Col className="industry-tab-text" xs={{size:12, order:2}} lg={{size:6, order:2}}>
            <p className="h2 mb-3">See At-A-Glance How Your Marketing Efforts Deliver Value</p>
            <p className="text mb-3">For marketing leaders, your focus is driving revenue, so your marketing strategies need to result in sustainable, profitable growth. That’s why measuring marketing performance across the breadth of your multi-location business is critical so you can know what’s working and quickly adjust what’s not.</p>
            <p className="text mb-3">With NearMe SEO, you can see your digital marketing performance metrics at-a-glance in one dashboard, across all your brand’s locations. There’s no easier way to gauge the impact of your multi-location business marketing efforts so you can ensure you’re optimizing for maximum revenue generation.</p>
          </Col>
        </Row>
      </div>
      <div className={this.state.activeTab==2?"industry-tab-item":"industry-tab-item d-none "}>
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:1}}>
            <div className="industry-tab-image" data-aos="fade-left">
              <img className="main-image img-fluid" src="/images/marketers/digital-marketers.jpg" />
              <Parallax  x={[-15, 0]} tagOuter="div">
              <img className="second-image img-fluid" src="/images/marketers/digital-marketers.png" />
              </Parallax>
            </div>
          </Col>
          <Col className="industry-tab-text" xs={{size:12, order:2}} lg={{size:6, order:2}}>
            <p className="h2 mb-3">Execute Powerful Digital Marketing From Brand Level to Local Level</p>
            <p className="text mb-3">As a multi-location digital marketer, you need cost-effective, channel-specific strategies that drive foot traffic and sales at each of your brand’s locations. Having a pulse on how customers are engaging with your digital campaigns is key.</p>
            <p className="text mb-3">NearMe SEO allows you to tap into powerful insights like industry-specific sentiment analysis so you can quickly understand how your business is performing with customers and execute informed marketing campaigns at scale, from the brand to the local level.</p>
          </Col>
        </Row>
      </div>
      <div className={this.state.activeTab==3?"industry-tab-item":"industry-tab-item d-none "}>
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:1}}>
            <div className="industry-tab-image" data-aos="fade-left">
              <img className="main-image img-fluid" src="/images/marketers/social-media-managers.jpg" />
              <Parallax  x={[-15, 0]} tagOuter="div">
              <img className="second-image img-fluid" src="/images/marketers/social-media-managers.png" />
              </Parallax>
            </div>
          </Col>
          <Col className="industry-tab-text" xs={{size:12, order:2}} lg={{size:6, order:2}}>
            <p className="h2 mb-3">Create Local Social That Engages and Sells – at Scale</p>
            <p className="text mb-3">Creating local social media content that builds brand awareness, cultivates customer loyalty, and increases sales can be challenging for social media marketers, especially when you have hundreds or even thousands of brand locations.</p>
            <p className="text mb-3">NearMe SEO enables you to leverage robust content libraries so you can easily create and post local social content tailored to each of your brand’s locations, across multiple networks without any added resources. We make it easy to quickly customize social posts for hyperlocal campaigns that engage your customers, turning online social into offline sales.</p>
          </Col>
        </Row>
      </div>

      <div className={this.state.activeTab==4?"industry-tab-item":"industry-tab-item d-none "}>
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:1}}>
            <div className="industry-tab-image" data-aos="fade-left">
              <img className="main-image img-fluid" src="/images/marketers/store-operators.jpg" />
              <Parallax  x={[-15, 0]} tagOuter="div">
              <img className="second-image img-fluid" src="/images/marketers/store-operators.png" />
              </Parallax>
            </div>
          </Col>
          <Col className="industry-tab-text" xs={{size:12, order:2}} lg={{size:6, order:2}}>
            <p className="h2 mb-3">Take Control of Localized Marketing, Without Added Overhead</p>
            <p className="text mb-3">When you’re busy managing one or more of your brand’s locations, you need to maximize your local marketing efforts without spending extra time or money.</p>
            <p className="text mb-3">With workflow approvals and pre-approved campaign templates, NearMe SEO enables distributed engagement from central marketing teams to local ones, so every store operator or franchisee can easily implement localized marketing campaigns that drive local customer engagement and foot traffic – without adding extra resources.</p>
          </Col>
        </Row>
      </div>

    </Container>

    </section>
    <section className="section built-for" id="built-for">
      <Container>
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:1}}>
            <p className="h2 mb-3">Built for Multi-Location Marketers.</p>
            <p className="text mb-3">No one makes it easier to manage location data, digital ads, reviews, local pages, and social media posts for hundreds or even thousands of business locations – from one platform.</p>
            <p className="text mb-3">Even with a lean marketing team, multi-location marketers can create branded, location-specific campaigns at scale, gauge at-a-glance how each location is performing across the known signals that influence proximity search, and empower franchisees and store operators to employ local-level marketing tailored to their customers and communities.</p>
            <p className="h6 text-secondary">EXPLORE ALL FEATURES</p>
          </Col>
          <Col className="" xs={{size:12, order:2}} lg={{size:6, order:2}}>
            <div className="single-advantage">
              <div className="icon"><img src="/images/marketers/visibility.svg"/></div>
              <div className="text">
                <p className="h5 mb-2">Boost Your Brand's Visibility</p>
                <p className="text">Improving your brand's online discoverability and local search rankings ensures your business will be found – right when consumers are looking</p>
              </div>
            </div>
            <div className="single-advantage">
              <div className="icon"><img src="/images/marketers/foot-traffic.svg"/></div>
              <div className="text">
                <p className="h5 mb-2">Increase Foot Traffic to Your Locations</p>
                <p className="text">Easily optimize against every critical signal that drives in-store traffic from “near me” searches</p>
              </div>
            </div>
            <div className="single-advantage">
              <div className="icon"><img src="/images/marketers/revenue.svg"/></div>
              <div className="text">
                <p className="h5 mb-2">Drive Revenue Across Your Business</p>
                <p className="text">Leverage a single platform for social media engagement, reputation management, and paid media campaigns at scale – and turn online interest to offline sales</p>
              </div>
            </div>
          </Col>
        </Row>
    </Container>

    </section>

    <div className="spacer mb-5 pb-5"/>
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
    <Footer />

  </div>
)}

 }

export default Home
