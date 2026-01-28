import React from 'react';
import Head from 'next/head';
import Nav from '../../components/nearmeseo/nav';
import Footer from '../../components/nearmeseo/footer';
import Clients from '../../components/nearmeseo/services/clients2';
import Contact from '../../components/nearmeseo/homepage/contact';
import { Parallax } from 'react-scroll-parallax';
import Link from 'next/link';
import { Container, Col, Row, Button, Form, FormGroup, Label, Input } from 'reactstrap';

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
      <title>Live Demo</title>
      <link rel='icon' href='/favicon.ico' />
    </Head>

    <Nav />
    <section className="section demo-form" id="demo-form">
    <Container>
      <Row className="justify-content-center">
        <Col lg="6" className=' text-center '>
          <p className="h1 mb-4">Get a Live Demo</p>
          <p className="h6 mb-5">See Why the Most Visible Brands Choose NearMe SEO.</p>
          <div className="demo-form-block">
            <p className="h2 mb-4">See it In Action</p>

            <Form>
              <Row>
                <Col md={6}>
                  <FormGroup>
                    <Input type="text" name="firstname" id="firstname" placeholder="First Name"/>
                  </FormGroup>
                </Col>
                <Col md={6}>
                  <FormGroup>
                  <Input type="text" name="lastname" id="lastname" placeholder="Last Name"/>
                  </FormGroup>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <FormGroup>
                    <Input type="text" name="company" id="company" placeholder="Company"/>
                  </FormGroup>
                </Col>
                <Col md={6}>
                  <FormGroup>
                  <Input type="text" name="title" id="title" placeholder="Title"/>
                  </FormGroup>
                </Col>
              </Row>
              <FormGroup>
                <Input type="email" name="email" id="email" placeholder="E-Mail" />
              </FormGroup>
              <FormGroup>
                <Input type="tel" name="phone" id="phone" placeholder="Phone"/>
              </FormGroup>
              <FormGroup>
                <Input type="textarea" name="message" id="message" placeholder="Message" />
              </FormGroup>
              <Button color="light">GET DEMO</Button>
              </Form>

          </div>
        </Col>
      </Row>
    </Container>
    </section>
    <Clients />

    <section className="section know-us" id="know-us">
    <Container>
      <Row className="align-items-center">
        <Col className="col-12 col-lg-6   know-us-left ">
          <div className="know-us-single">
            <p className=" h2">Know who you’re getting into business with<span className="text-primary">.</span></p>
            <p className=" text">Reviews can increase a brand’s conversions by 115%, but only if they’re managed properly. Keeping your online reputation squeaky clean is infinitely easier when you can check every box using a single dashboard, instead of toggling between multiple backends and accounts.</p>
            <Button color="secondary">MEET THE TEAM</Button>
          </div>
        </Col>
        <Col className="col-12 col-lg-6   know-us-right  ">
          <Parallax   x={[5, -5]} tagOuter="div">
          <img className="img-fluid" src="/images/live-demo/team.png" data-aos="fade-left"/>
          </Parallax>

        </Col>
      </Row>
    </Container>

    </section>

    <section className="section join-us" id="join-us">
      <Parallax   y={[20, -20]} tagOuter="div">
      <div className="bg-wrapper" style={{"backgroundImage":"url(/images/live-demo/join-us.jpg)"}}></div>
      </Parallax>
      <Container>
        <Row className="align-items-center">
          <Col className="col-12 col-lg-7 offset-lg-5 join-us-inner">
            <p className="h1">Here’s how it all goes down<span className="text-primary">:</span></p>
            <div className="list-icon"><img className="icon" src="/images/live-demo/icon.svg"/> <p className="text">A NearMe SEO <span>rep will reach out</span> to you</p></div>
            <div className="list-icon"><img className="icon" src="/images/live-demo/icon.svg"/> <p className="text">We’ll set up a <span>demo and get to know you better</span></p></div>
            <div className="list-icon"><img className="icon" src="/images/live-demo/icon.svg"/> <p className="text">Our local search pros will <span>customize a plan</span> for you</p></div>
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
