import React from 'react'
import Head from 'next/head'
import Nav from '../../components/nearmeseo/nav'
import Footer from '../../components/nearmeseo/footer'
import Clients from '../../components/nearmeseo/homepage/clients'
import Clients2 from '../../components/nearmeseo/services/clients'
import Contact from '../../components/nearmeseo/homepage/contact'
import ClientNumbers from '../../components/nearmeseo/homepage/client-numbers'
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
      <title>Home</title>
      <link rel='icon' href='/favicon.ico' />
    </Head>

    <Nav />
    <section className="section hero" id="hero">
    <Container>
    <div className="row align-items-center ">
      <div className="col-lg-6 pe-lg-5 hero-left">
        <p className="h2 sub-title">The only platform you need for—</p>
        <p className="h1 title">Proximity Search Marketing<span className="text-primary">.</span></p>
        <p className="pe-lg-5">You want to be a legend in your own town? With our technology and team, you’ll have all the necessary tools to put yourself front-and-center when customers need you most.</p>
      </div>
      <div className="col-lg-6 hero-right"><img className="img-fluid" data-aos="fade-left" src="/images/hero-img.png"/></div>
    </div>
    </Container>
    </section>
    <Clients nospace={true}/>
    <section className="section" id="platform">
    <Container>
      <Row>
        <Col className="col-12 col-lg-10 offset-lg-1 text-center mt-3 mb-2">
          <p className="h3">The Only Platform you need for Marketing Your Business</p>
        </Col>
        <Col className="col-12 col-lg-6 offset-lg-3 text-center mb-2 ">
          <p className="">Always make sure your business is showing up in the “near me” search and to improve visibility and drive revenue.</p>
        </Col>
        <Col className="col-12 col-lg-8 offset-lg-2 text-center  p-3">
          <img className="img-fluid" src="/images/platform.png" data-aos="fade-up"/>

        </Col>
      </Row>
      <Row className="advantages">
        <Col lg="4" className='text-center mb-3'>
          <p className="h4">Be Discovered</p>
          <p className="">Show up for nearby customers, we take actionable steps based on what we know about the performance of each location in local search.</p>
        </Col>
        <Col lg="4" className='text-center mb-3'>
          <p className="h4">Get Chosen</p>
          <p className="">Make good impressions of your brand by having control over how it looks next to other brands. Reputation is one of the main factors.</p>
        </Col>
        <Col lg="4" className='text-center mb-3'>
          <p className="h4">Drive Loyalty</p>
          <p className="">You can create good impressions for your brand when someone is buying something. You have more control over how your brand appears to prospects.</p>
        </Col>
      </Row>
      <div className="mb-5 text-center"><a href="#"><Button color="secondary" size="lg" block>BUY NOW</Button></a></div>
    </Container>
    </section>


    <section className="section" id="covid">
    <Container>
      <Row className="align-items-center">
        <Col className="col-12 col-lg-6  text-center covid-left ">
          <Parallax   x={[-7, 7]} tagOuter="div">
            <img className="img-fluid" src="/images/covid-19.png" data-aos="fade-right"/>
          </Parallax>

        </Col>
        <Col className="col-12 col-lg-6 covid-right text-white ps-lg-4 ">
          <p className="h2 mb-4">COVID-19 changed life as we knew it. We're constantly improving our platform to meet the demands of the new digital era.</p>
          <p className=" h5">From one day to the next, people are searching for your services. Showing up when they search for it is everything. It pays to be number one, we put you at the top with advanced corporate level proximity search marketing. Let our expertise and features do the heavy lifting to ensure local dominance.</p>
        </Col>
      </Row>
      </Container>
    </section>
    <section className="section" id="benefits">
    <Container>
      <Row>
        <Col className="col-12 col-lg-8 offset-lg-2 text-center  ">
          <p className="h3">Come one, come all: solutions tailored just for you.</p>
          <p className="">If you're interested in an answer to your problem, then this is the place for you.</p>
        </Col>
      </Row>
      <div  className={this.state.activeTab==2?"my-4 brand-toggle switched":"my-4 brand-toggle"} onClick={()=>this.switchTabs()}>
        <div className="toggle-title">BRAND</div>
        <div className="toggle-main"><div className="toggle-circle"></div></div>
        <div className="toggle-title">AGENCY</div>
      </div>
      <div className={this.state.activeTab==2?"benefit-block brand-block  d-none":"benefit-block brand-block "} >
        <Row className="align-items-center">
        <Col xs={{size:"12", order:1}} lg={{size:"6", order:1}}>
          <div className="benefit-image left-image google-listings" data-aos="fade-right">
            <img className="main-image img-fluid " src="/images/google-listings.jpg" />
            <img className="second-image second-image-1 img-fluid" src="/images/google-listings-1.png"  data-aos="zoom-in" data-aos-delay="200"/>
            <img className="second-image second-image-2 img-fluid" src="/images/google-listings-2.png" data-aos="zoom-in" data-aos-delay="300"/>
            <img className="second-image second-image-3 img-fluid" src="/images/google-listings-3.png" data-aos="zoom-in" data-aos-delay="400"/>
          </div>
        </Col>
        <Col className="benefit-text" xs={{size:12, order:2}} lg={{size: 6, order: 2}}>
          <p className="h3">The Only Plan You Need to Dominate Proximity Search.</p>
          <p className="d-none d-lg-block">In a world of many options, trust can be hard to find. It can be easy to make one mistake and have that mistake ruin your reputation with people. That is why our API is a two-way information highway. Our system will pull new data from the client anytime it updates and then send that new data out to all lists across the globe.</p>
        </Col>
        </Row>
        <Row className="align-items-center">
        <Col xs={{size:12, order:1}} lg={{size:6, order:2}}>
          <div className="benefit-image right-image store-locator" data-aos="fade-left">
            <img className="main-image img-fluid" src="/images/store-locator.jpg" />
            <img className="second-image second-image-1 img-fluid" src="/images/store-locator-1.png" data-aos="fade-right" data-aos-delay="200"/>
          </div>
        </Col>
        <Col className="benefit-text" xs={{size:12, order:2}} lg={{size:6, order:1}}>
          <p className="h3">Be #1 when they search for your service or product; with our robust store locator.</p>
          <p className="d-none d-lg-block">Improve your online appearance by adding browsable live inventory, a handy “call” button, and geolocation tools that automatically populate your location map with the store(s) nearest to them.</p>
        </Col>
        </Row>
        <Row className="align-items-center">
        <Col xs={{size:12, order:1}} lg={{size:6, order:1}}>
          <div className="benefit-image left-image brand-reputation" data-aos="fade-right">
            <img className="main-image img-fluid" src="/images/brand-reputation.jpg" />
            <img className="second-image second-image-1 img-fluid" src="/images/brand-reputation-1.png"  data-aos="fade-right" data-aos-delay="200"/>
            <img className="second-image second-image-2 img-fluid" src="/images/brand-reputation-2.png" data-aos="fade-up" data-aos-delay="300"/>

          </div>
        </Col>
        <Col className="benefit-text" xs={{size:12, order:2}} lg={{size:6, order:2}}>
          <p className="h3">We keep your brand reputation squeaky clean.</p>
          <p className="d-none d-lg-block">Reviews from our customers are important because they can tell us how we're doing. You can see the good and bad reviews on our platform. Our experts help you to manage and respond to them all.</p>
        </Col>
        </Row>
      </div>
      <div className={this.state.activeTab==2?"benefit-block agency-block  ":"benefit-block agency-block d-none"} >
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:2}}>
            <div className="benefit-image right-image our-tools" data-aos="fade-left">
              <img className="main-image img-fluid" src="/images/our-tools.jpg" />
              <img className="second-image second-image-1 img-fluid" src="/images/our-tools-1.svg"  data-aos="zoom-in" data-aos-delay="200"/>

            </div>
          </Col>
          <Col className="benefit-text" xs={{size:12, order:2}} lg={{size:6, order:1}}>
            <p className="h3">Declutter your to-do list with powerful tools and a helping hand.</p>
            <p className="d-none d-lg-block">Our proprietary technology and white-label collateral materials are designed to help you grow and thrive beyond measure. If you want to give your clients the moon, you’ll need our tools and experts in your corner!</p>
          </Col>
        </Row>
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:1}}>
            <div className="benefit-image left-image white-label" data-aos="fade-right">
              <img className="main-image img-fluid" src="/images/white-label.jpg" />
              <img className="second-image second-image-1 img-fluid" src="/images/white-label-1.png"  data-aos="zoom-in" data-aos-delay="200"/>
            </div>
          </Col>
          <Col className="benefit-text" xs={{size:12, order:2}} lg={{size:6, order:2}}>
            <p className="h3">Make our white-label management platform your own.</p>
            <p className="d-none d-lg-block">Like grandma’s famous pasta sauce, some things are just better when there’s a secret ingredient involved. That’s why our white-label management platform can be customized to fit your branding, for a cohesive experience that allows you to provide top-tier tools for your clients.</p>
          </Col>
        </Row>
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:2}}>
            <div className="benefit-image right-image brand-experience" data-aos="fade-left">
              <img className="main-image img-fluid" src="/images/brand-experience.jpg" />
              <img className="second-image second-image-1 img-fluid" src="/images/brand-experience-1.png"  data-aos="zoom-in" data-aos-delay="200"/>
              <img className="second-image second-image-2 img-fluid" src="/images/brand-experience-2.png" data-aos="zoom-in" data-aos-delay="300"/>
              <img className="second-image second-image-3 img-fluid" src="/images/brand-experience-3.png" data-aos="zoom-in" data-aos-delay="400"/>
            </div>
          </Col>
          <Col className="benefit-text" xs={{size:12, order:2}} lg={{size:6, order:1}}>
            <p className="h3">Unlock superior brand experiences for your clients.</p>
            <p className="d-none d-lg-block">Down to the last detail, our listings management software gives brands the tools to enhance their directory listings with informative snippets like promotional posts, upcoming events, and a sneak peek into their inventory with Google’s “See What’s in Store” feature.</p>
          </Col>
        </Row>
      </div>
    </Container>

    </section>
    <ClientNumbers/>
    <div className="my-5 py-4"/>
    <Clients2/>
    <Contact />
    <Footer />

  </div>
)}

 }

export default Home
