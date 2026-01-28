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
      <title>Industries </title>
      <link rel='icon' href='/favicon.ico' />
    </Head>

    <Nav />
    <section className="section hero" id="industries">
    <Container>
    <div className="row align-items-center ">
      <div className="col-lg-7 hero-left">
        <p className="h1 title"><span>Multi-Location Marketing</span><br/>Solutions for Every Industry<span className="text-primary">:</span></p>
        <p className="pe-lg-5">Across all location-based industries, consumers are using “near me” proximity searches. These local searchers have a high purchase intent, with 76% visiting a local business within 24 hours.</p>
      </div>
      <div className="col-lg-5 hero-right"><img className="img-fluid" data-aos="fade-left" src="/images/industries/industries.png"/></div>
    </div>
    </Container>
    </section>
    <section className="section industry-tabs" id="industry-tabs">
    <Container>
      <Row>
        <Col className="col-12 col-lg-10 offset-lg-1 text-center  ">
          <p className="h3">Learn How NearMe SEO Can Help Your Industry Increase Visibility and Attract More Customers</p>
        </Col>
      </Row>
      <div className="tabs-switcher-wrap">
        <div className={this.state.activeTab==1?"tabs-switcher active":"tabs-switcher"} onClick={()=>this.setState({activeTab:1})}>FINANCIAL SERVICES</div>
        <div className={this.state.activeTab==2?"tabs-switcher active":"tabs-switcher"} onClick={()=>this.setState({activeTab:2})}>FOOD & BEVERAGE</div>
        <div className={this.state.activeTab==3?"tabs-switcher active":"tabs-switcher"} onClick={()=>this.setState({activeTab:3})}>HEALTH & WELLNESS</div>
        <div className={this.state.activeTab==4?"tabs-switcher active":"tabs-switcher"} onClick={()=>this.setState({activeTab:4})}>HOSPITALITY</div>
        <div className={this.state.activeTab==5?"tabs-switcher active":"tabs-switcher"} onClick={()=>this.setState({activeTab:5})}>RETAIL PRODUCTS & SERVICES</div>
      </div>

      <div className={this.state.activeTab==1?"industry-tab-item":"industry-tab-item d-none "}>
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:1}}>
            <div className="industry-tab-image" data-aos="fade-left">
              <img className="main-image img-fluid" src="/images/industries/financial-services.jpg" />
              <Parallax  x={[-15, 0]} tagOuter="div">
              <img className="second-image img-fluid" src="/images/industries/financial-services.png" />
              </Parallax>
            </div>
          </Col>
          <Col className="industry-tab-text" xs={{size:12, order:2}} lg={{size:6, order:2}}>
            <p className="h2 mb-3">Be Visible In Moments of Financial Decision</p>
            <p className="text mb-3">Despite all the digital advancements in financial services — when it comes to a big financial decision like buying a home or helping a child open a checking account — consumers still want an in-person experience. However, these in-person experiences almost always start with an online search. With NearMe SEO, ensure your brand is visible and inspires trust in these critical financial decision-making moments.</p>
            <Row className="align-items-center">
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Banks</Button></Col>
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Credit Unions</Button></Col>
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">ATMs</Button></Col>
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Insurance Carriers</Button></Col>
            </Row>
          </Col>
        </Row>
      </div>
      <div className={this.state.activeTab==2?"industry-tab-item":"industry-tab-item d-none "}>
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:1}}>
            <div className="industry-tab-image" data-aos="fade-left">
              <img className="main-image img-fluid" src="/images/industries/food-beverage.jpg" />
              <Parallax  x={[-15, 0]} tagOuter="div">
              <img className="second-image img-fluid" src="/images/industries/food-beverage.png" />
              </Parallax>
            </div>
          </Col>
          <Col className="industry-tab-text" xs={{size:12, order:2}} lg={{size:6, order:2}}>
            <p className="h2 mb-3">Help Your Customers Satisfy Cravings Fast</p>
            <p className="text mb-3">Today’s consumers are making more informed dining decisions. When hunger or thirst sets in, consumers will turn to a smart device and search for whatever they are craving. The question is, will your closest location be visible? With NearMe SEO, you’ll have more control and visibility into the local search performance of every location, across all the most important discovery networks.</p>
            <Row className="align-items-center">
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Restaurants</Button></Col>
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Fast Food</Button></Col>
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Quick Serve</Button></Col>
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Bars</Button></Col>
            </Row>
          </Col>
        </Row>
      </div>
      <div className={this.state.activeTab==3?"industry-tab-item":"industry-tab-item d-none "}>
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:1}}>
            <div className="industry-tab-image" data-aos="fade-left">
              <img className="main-image img-fluid" src="/images/industries/health-wellness.jpg" />
              <Parallax  x={[-15, 0]} tagOuter="div">
              <img className="second-image img-fluid" src="/images/industries/health-wellness.png" />
              </Parallax>
            </div>
          </Col>
          <Col className="industry-tab-text" xs={{size:12, order:2}} lg={{size:6, order:2}}>
            <p className="h2 mb-3">Attract More Health-Conscious Clients</p>
            <p className="text mb-3">When it comes to health-related questions, 80% of U.S. consumers search the internet for information on everything from specific medical treatments to fitness and nutrition. With NearMe SEO, establish a prominent web presence, improving your visibility on the networks that matter most. And inspire trust with accurate, complete information, well-managed reviews, and engaging social content.</p>
            <Row className="align-items-center">
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Gyms</Button></Col>
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Healthcare</Button></Col>
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Urgent Care</Button></Col>
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Dental Care</Button></Col>
            </Row>
          </Col>
        </Row>
      </div>
      <div className={this.state.activeTab==4?"industry-tab-item":"industry-tab-item d-none "}>
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:1}}>
            <div className="industry-tab-image" data-aos="fade-left">
              <img className="main-image img-fluid" src="/images/industries/hospitality.jpg" />
              <Parallax  x={[-15, 0]} tagOuter="div">
              <img className="second-image img-fluid" src="/images/industries/hospitality.png" />
              </Parallax>
            </div>
          </Col>
          <Col className="industry-tab-text" xs={{size:12, order:2}} lg={{size:6, order:2}}>
            <p className="h2 mb-3">Drive More Bookings by Being Everywhere Your Guests Are</p>
            <p className="text mb-3">Today’s adventurous consumers use their smart device as a trusted travel guide. They consult their smartphones when planning their trip, and making dining, lodging, and entertainment decisions along their journey. With NearMe SEO, your locations will be visible everywhere the high-intent traveler is searching. And your digital presence will stand out, with easy to manage promotions and photos that showcase the experiences guests can expect.</p>
            <Row className="align-items-center">
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Entertainment</Button></Col>
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Hotels</Button></Col>
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Auto Rental</Button></Col>
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Lorem Ipsum</Button></Col>
            </Row>
          </Col>
        </Row>
      </div>
      <div className={this.state.activeTab==5?"industry-tab-item":"industry-tab-item d-none "}>
        <Row className="align-items-center">
          <Col xs={{size:12, order:1}} lg={{size:6, order:1}}>
            <div className="industry-tab-image" data-aos="fade-left">
              <img className="main-image img-fluid" src="/images/industries/retail.jpg" />
              <Parallax  x={[-15, 0]} tagOuter="div">
              <img className="second-image img-fluid" src="/images/industries/retail.png" />
              </Parallax>
            </div>
          </Col>
          <Col className="industry-tab-text" xs={{size:12, order:2}} lg={{size:6, order:2}}>
            <p className="h2 mb-3">Be Found Online, Drive Traffic Offline</p>
            <p className="text mb-3">Connecting online to offline retail experiences has never been more important. Today’s shoppers want reassurance from your digital presence that they’ll find what they’re looking for before they step inside your store. With NearMe SEO, you’ll have control of how your brand shows up digitally, driving more customers through your doors.</p>
            <Row className="align-items-center">
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Auto Dealerships</Button></Col>
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Auto Services</Button></Col>
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Clothing Stores</Button></Col>
              <Col xs="12" sm="6"><Button color="secondary" size="lg" className="d-block w-100 mb-3">Grocery Stores</Button></Col>
            </Row>
          </Col>
        </Row>
      </div>
    </Container>

    </section>
    <Container>
      <Row>
        <Col className="col-12 col-lg-10 offset-lg-1 text-center  ">
          <p className="h2 mb-5">The Results Speak for Themselves</p>
        </Col>
      </Row>
    </Container>

    <ClientNumbers/>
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
