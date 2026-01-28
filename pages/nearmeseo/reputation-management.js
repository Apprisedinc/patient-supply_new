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
      <title>Reviews & Reputation</title>
      <link rel='icon' href='/favicon.ico' />
    </Head>

    <Nav />
    <section className="section hero" id="reputation-management">
    <Container>
    <div className="row align-items-center ">
      <div className="col-lg-6 pe-lg-5 hero-left">
        <p className="h1 title"><span>Reputation</span><br/>Management<span className="text-primary">:</span></p>
        <p className="h2 sub-title">practice proper reputation hygiene.</p>
      </div>
      <div className="col-lg-6 hero-right"><img className="img-fluid" data-aos="fade-left" src="/images/reputation-management/reputation-management.png"/></div>
    </div>
    </Container>
    </section>
    <section className="section service-icons" id="services">
    <Container>
      <Row className="services">
        <Col lg="4" className='single-service text-center '>
          <img className="img-fluid service-icon" src="/images/reputation-management/one-place.svg"/>
          <p className="h4"><span className="text-primary">Manage</span> all of your<br/>reviews in <span className="text-primary">one place</span></p>
          <p className="text">Our dashboard centralizes reviews from all of your directories, making it easier than ever to manage your online reputation and respond to every customer using a single login.</p>
        </Col>
        <Col lg="4" className='single-service text-center '>
          <img className="img-fluid service-icon" src="/images/reputation-management/google-rankings.svg"/>
          <p className="h4"><span className="text-primary">Improve</span> your<br/> Google<span className="text-primary"> rankings</span></p>
          <p className="text">Fun fact: customer reviews are the second most important factor when Google is choosing who gets top billing on a search results page. More interaction = higher rank.</p>
        </Col>
        <Col lg="4" className='single-service text-center '>
          <img className="img-fluid service-icon" src="/images/reputation-management/reviews.svg"/>
          <p className="h4">Keep the <br/><span className="text-primary">reviews</span> comin’</p>
          <p className="text">With the help of our Review Generator tool, you can build new reviews across your own digital platforms by retargeting recent customers with surveys and prompts.</p>
        </Col>
      </Row>
    </Container>
    </section>
    <section className="section why-us" id="why-us">
    <Container>
      <Row className="align-items-center">
        <Col className="col-12 col-lg-6   why-us-left ">
          <div className="why-us-single">
            <p className=" h3">Why shoppers <span className="text-primary">♥</span> reviews.</p>
            <p className=" text">The facts speak for themselves: 97% of consumers read reviews before they make a purchase. Generating new reviews is the best way to give shoppers the reassurance they need, and responding to negative feedback shows them that you’re listening – and that you care.</p>
          </div>
          <div className="why-us-single">
            <p className=" h3">Why our customers <span className="text-primary">♥</span> reviews.</p>
            <p className=" text">Reviews can increase a brand’s conversions by 115%, but only if they’re managed properly. Keeping your online reputation squeaky clean is infinitely easier when you can check every box using a single dashboard, instead of toggling between multiple backends and accounts.</p>
          </div>
        </Col>
        <Col className="col-12 col-lg-6   why-us-right  ">
          <img className="img-fluid" src="/images/reputation-management/why-choose-us.png" data-aos="fade-left"/>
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
                <p className="number text-primary">22%</p>
                <p className="text">online review signals have a 22% influence on local search rank</p>
              </Col>
              <Col xs="6" lg="4" className='single-number text-center '>
                <p className="number text-primary">82%</p>
                <p className="text">of consumers read local business reviews online before purchasing</p>
              </Col>
              <Col xs="6" lg="4" className='single-number text-center '>
                <p className="number text-primary">80%</p>
                <p className="text">of consumers haven't purchased based solely on negative reviews</p>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
    <section className="section join-us" id="join-us">
      <Parallax   y={[20, -20]} tagOuter="div">
      <div className="bg-wrapper" style={{"backgroundImage":"url(/images/reputation-management/join-us.jpg)"}}></div>
      </Parallax>
      <Container>
        <Row className="align-items-center">
          <Col className="col-12 col-lg-7 offset-lg-5 join-us-inner">
            <p className="h1">The team behind the tech is here to help<span className="text-primary">.</span></p>
            <p className="text">Choosing NearMe SEO is a two-for-one deal: not only are you getting a supercharged management platform, but you’re also joining forces with a team that cares. For example, if you don’t have the capacity to respond to your customers’ reviews, we can do so on your behalf!</p>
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
            <a className="all-in-one-inner active">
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
