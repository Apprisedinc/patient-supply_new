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
  <div  className="nearmeseo">
    <Head>
      <title>Marketers</title>
      <link rel='icon' href='/favicon.ico' />
    </Head>

    <Nav />
    <section className="section hero" id="near-me-seo">
    <Container>
    <div className="row align-items-center ">
      <div className="col-lg-7 hero-left">
        <p className="h1 title"><span>Take Control of Your</span><br/>Local Digital Presence<span className="text-primary">:</span></p>
        <p className="pe-lg-5">What makes NearMe SEO unique is our ability to monitor and improve how your brand shows up across the most important local discovery networks.</p>
      </div>
      <div className="col-lg-5 hero-right"><img className="img-fluid" data-aos="fade-left" src="/images/near-me-seo/near-me-seo.png"/></div>
    </div>
    </Container>
    </section>
    <section className="section numbers" id="numbers">
      <Container>
        <Row>
          <Col className="col-12 col-lg-8 offset-lg-2 text-center  ">
            <p className="h3">The NearMe SEO Difference, Better Local Visibility<span className="text-primary">.</span></p>
          </Col>
          <Col className="col-12 col-lg-10 offset-lg-1 text-center  ">
            <Row className="justify-content-center">
              <Col xs="6" lg="4" className='single-number text-center '>
                <p className="number text-primary">97%</p>
                <p className="text">of the time clients rank in Google 3-Pack for relevant keywords</p>
              </Col>
              <Col xs="6" lg="4" className='single-number text-center '>
                <p className="number text-primary">96%</p>
                <p className="text">of client reviews responded to in an average of 5 hours</p>
              </Col>
              <Col xs="6" lg="4" className='single-number text-center '>
                <p className="number text-primary">99%</p>
                <p className="text">or greater listing data accuracy, #1 local SEO ranking factor</p>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
    <section className="section built-for bordered" id="built-for">
      <Container>
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:1}} className="one-platform">
            <p className="h2 mb-3">One Platform to Dominate Local Marketing</p>
            <p className="text mb-3">While location-based marketing solutions are plentiful – all solutions are far from equal. As the pioneer in multi-location marketing and the ongoing innovation leader, NearMe SEO offers our esteemed family of customer brands the best results in the industry.</p>
            <p className="text mb-3">Whether it is local listings, online reviews, your location pages, local social media posts or ads – NearMe SEO has the broadest set of capabilities for a similar price to most single-solution vendors.</p>
          </Col>
          <Col className="" xs={{size:12, order:2}} lg={{size:6, order:2}}>
            <div className="single-advantage">
              <div className="icon"><img src="/images/near-me-seo/single-code-base.svg"/></div>
              <div className="text">
                <p className="h5 mb-2">Benefit From a Single Code Base</p>
                <p className="text">Unlike most software in this market, we are not a “Frankenstein” collection of third party systems. We have direct oversight into every aspect of our system and can provide cross-platform insights no other vendor offers.</p>
              </div>
            </div>
            <div className="single-advantage">
              <div className="icon"><img src="/images/near-me-seo/networks.svg"/></div>
              <div className="text">
                <p className="h5 mb-2">Connect with Networks that Matter</p>
                <p className="text">As a location-based marketing platform pioneer, we have developed our solutions alongside the networks that matter most. We have better access, more tightly woven roadmaps, and the ability to innovate alongside major networks faster.</p>
              </div>
            </div>
            <div className="single-advantage">
              <div className="icon"><img src="/images/near-me-seo/customer-service.svg"/></div>
              <div className="text">
                <p className="h5 mb-2">Experience Unrivaled Customer Service</p>
                <p className="text">NearMe SEO combines a fully automated platform with hands-on expertise and guidance that is unrivaled in the industry. For others, customer service is a function. At NearMe SEO, customer obsession is at our core.</p>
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
    <section className="section local-at-scale" id="local-at-scale">
    <Container>
      <Row  className='align-items-center'>
        <Col className="col-12 col-lg-4 local-left">
          <p className="h3 text-secondary">Local Marketing At Scale</p>
          <p className="text m-0 mt-2">Monitor every mention of your brand and never miss an opportunity to engage.</p>
        </Col>
        <Col className="col-12 col-lg-6 local-right">
          <Row className='align-items-center justify-content-center'>
            <Col className="col-6 col-lg-4 text-center">
              <p className="number">5M+</p>
              <p className="text">Listings</p>
            </Col>
            <Col className="col-6 col-lg-4 text-center">
              <p className="number">250M+</p>
              <p className="text">Social Post</p>
            </Col>
            <Col className="col-6 col-lg-4 text-center">
              <p className="number">500M+</p>
              <p className="text">Reviews</p>
            </Col>
          </Row>

        </Col>
      </Row>
    </Container>
    </section>
    <section className="section review-circles" id="review-circles">
    <Container>
      <div className="single-review review-1">
        <div className="circle">
          <img className='user-img' src="/images/near-me-seo/user-1.png"/>
        </div>
        <div className="box">
          <div className="box-content">
            <div className="stars">
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
            </div>
            <div className="user">
              <img className='img' src="/images/near-me-seo/user-1.png"/>
              <div className="name h6 m-0">Lucy L.</div>
            </div>
            <div className="review">Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</div>
            <div className="reply-box">
              <div className="text">Lorem Ipsum has been the industry's standard dummy text ever since</div>
              <Button color="secondary" size="sm">Submit</Button>
            </div>
          </div>
        </div>
      </div>
      <div className="single-review review-2">
        <div className="circle">
          <img className='user-img' src="/images/near-me-seo/user-2.png"/>
        </div>
        <div className="box">
          <img className="box-img img-fluid" src="/images/near-me-seo/review-1.jpg"/>
          <div className="box-content">
            <div className="stars">
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/no-star.svg"/>
            </div>
            <div className="user">
              <img className='img' src="/images/near-me-seo/user-2.png"/>
              <div className="name h6 m-0">John K.</div>
            </div>
            <div className="review">Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an</div>
            <div className="reply-box">
              <div className="user">
                <img className='img' src="/images/near-me-seo/reply-1.png"/>
                <div className="name h6 m-0">Brand</div>
              </div>
              <div className="text">Lorem Ipsum has been the industry's standard dummy text ever since</div>
              <Button color="secondary" size="sm">Submit</Button>
            </div>
          </div>
        </div>
      </div>
      <div className="single-review review-3">
        <div className="circle">
          <img className='user-img' src="/images/near-me-seo/user-3.png"/>
        </div>
        <div className="box">
          <div className="box-content">
            <div className="stars">
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
            </div>
            <div className="user">
              <img className='img' src="/images/near-me-seo/user-3.png"/>
              <div className="name h6 m-0">Jane M.</div>
            </div>
            <div className="review">Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</div>
            <div className="reply-box">
              <div className="text">Lorem Ipsum has been the industry's standard dummy text ever since</div>
              <Button color="secondary" size="sm">Submit</Button>
            </div>
          </div>
        </div>
      </div>
      <div className="single-review review-right review-4">
        <div className="circle">
          <img className='user-img' src="/images/near-me-seo/user-4.png"/>
        </div>
        <div className="box">
          <img className="box-img img-fluid" src="/images/near-me-seo/review-1.jpg"/>
          <div className="box-content">
            <div className="stars">
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/no-star.svg"/>
            </div>
            <div className="user">
              <img className='img' src="/images/near-me-seo/user-4.png"/>
              <div className="name h6 m-0">Michael A.</div>
            </div>
            <div className="question">Q: Lorem Ipsum is simply dummy text of the printing and typesetting industry.</div>
            <div className="reply-box">
              <div className="user">
                <img className='img' src="/images/near-me-seo/reply-1.png"/>
                <div className="name h6 m-0">Brand</div>
              </div>
              <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</div>
              <Button color="secondary" size="sm">Submit</Button>
            </div>
          </div>
        </div>
      </div>
      <div className="single-review review-right review-5">
        <div className="circle">
          <img className='user-img' src="/images/near-me-seo/user-5.png"/>
        </div>
        <div className="box">
          <img className="box-img img-fluid" src="/images/near-me-seo/review-1.jpg"/>
          <div className="box-content">
            <div className="stars">
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/star.svg"/>
              <img className='star' src="/images/near-me-seo/no-star.svg"/>
            </div>
            <div className="user">
              <img className='img' src="/images/near-me-seo/user-5.png"/>
              <div className="name h6 m-0">Jennifer S.</div>
            </div>
            <div className="review">Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</div>
            <div className="reply-box">
              <div className="text">Lorem Ipsum has been the industry's standard dummy text ever since</div>
              <Button color="secondary" size="sm">Submit</Button>
            </div>
          </div>
        </div>
      </div>
      <div className="single-review review-right review-6">
        <div className="circle">
          <img className='user-img' src="/images/near-me-seo/user-6.png"/>
        </div>
        <div className="box">
          <img className="box-img img-fluid" src="/images/near-me-seo/review-2.jpg"/>
          <div className="box-content">
            <div className="user">
              <img className='img' src="/images/near-me-seo/user-6.png"/>
              <div className="name h6 m-0">Nick D.</div>
            </div>
            <div className="review">Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an</div>
            <div className="reply-box">
              <div className="user">
                <img className='img' src="/images/near-me-seo/reply-2.png"/>
                <div className="name h6 m-0">Brand</div>
              </div>
              <div className="text">Lorem Ipsum has been the industry's standard dummy text ever since</div>
              <Button color="secondary" size="sm">Submit</Button>
            </div>
          </div>
        </div>
      </div>
    </Container>
    </section>
    <Contact />
    <Footer />

  </div>
)}

 }

export default Home
