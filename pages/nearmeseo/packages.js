import React from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Nav from '../../components/nearmeseo/nav'
import Footer from '../../components/nearmeseo/footer'
import Contact from '../../components/nearmeseo/homepage/contact'
import Clients from '../../components/nearmeseo/services/clients2'
import { Parallax } from 'react-scroll-parallax';
import ClientNumbers from '../../components/nearmeseo/homepage/client-numbers'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'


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
    <section className="section hero" id="packages">
    <Container>
    <div className="row align-items-center ">
      <div className="col-lg-7 hero-left">
        <p className="h1 title"><span>One Powerful Platform</span><br/>Three Tailored Packages<span className="text-primary">:</span></p>
        <p className="pe-lg-5 mt-3">Join the world's leading brands who rely on NearMe SEO to be discovered, get chosen, and drive loyalty from local customers.</p>
      </div>
      <div className="col-lg-5 hero-right"><img className="img-fluid" data-aos="fade-left" src="/images/packages/packages.png"/></div>
    </div>
    </Container>
    </section>
    <section className="section packages " id="packages-list">
    <Container>
      <Row className="">
        <Col md="6" lg="4" className=''>
          <div className="single-package package-1">
              <div className="h2 mb-3 package-title">Presence</div>
              <div className="package-text">Realize differentiated local listings, reputation monitoring, and outstanding social presence.</div>
              <ul className="package-items">
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Core Network Listings Package</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Real-time Location Monitoring & Publishing, Self-Service Geo-Coding and Keyword Suggestions</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Reputation Monitoring</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Social Monitoring & Publishing</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Analytics: Listings, Reputation, Social, and Proximity Search Optimization Dashboard</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Team Management, Standard Alerts and Mobile Access</li>
              </ul>
              <Link href="/live-demo"><a className="btn-wrap"><Button color="primary">Schedule Demo</Button></a></Link>
          </div>
        </Col>
        <Col md="6" lg="4" className=''>
          <div className="single-package package-2">
              <div className="h2 mb-3 package-title">Growth</div>
              <div className="package-text">Grow your locations, respond to reviews, curate content, and collaborate at scale.</div>
              <ul className="package-items">
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Core Network Listings Package</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Real-time Location Publishing + Optimization, Detailed Business Attributes and Content</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Reputation Monitoring + Response, Google Q&A, Templates, Keyword Suggestions, Sentiment Analysis</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Social Monitoring + Publishing, Boosted Posts, Content Library & Templates, Keyword Suggestions</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Analytics: Listings, Reputation, Social, and Proximity Search Optimization Dashboard</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Analytics + Report Builder & Exports, API Access</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Team Management + User Roles, Publishing Moderation and Customizable Alerts</li>
              </ul>
              <Link href="/live-demo"><a className="btn-wrap"><Button color="primary">Schedule Demo</Button></a></Link>
          </div>
        </Col>
        <Col md="6" lg="4" className=''>
          <div className="single-package package-3">
              <div className="h2 mb-3 package-title">Optimization</div>
              <div className="package-text">Optimize all your brands, teams' local marketing efforts, including social advertising and SSO.</div>
              <ul className="package-items">
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Core Network Listings Package</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Real-time Location Publishing + Unlimited Content</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Reputation + Automated Review Response</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Social + Advertising and Campaign Library</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />APIs + Single Sign On (SSO)</li>
                <li className="package-item-single"><FontAwesomeIcon icon={faCheck} className="icon" />Team Management + Unlimited User Roles, Facebook Messenger Alerts</li>
              </ul>
              <Link href="/live-demo"><a className="btn-wrap"><Button color="light">Schedule Demo</Button></a></Link>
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
