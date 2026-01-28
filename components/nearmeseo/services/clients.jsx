import React from 'react'
import Slider from "react-slick";

import { Container, Row, Col,  Form, FormControl, Button } from 'reactstrap'

class Clients extends React.Component {
  constructor(props) {
    super(props);

  }

  render() {
    var settings = {
      dots: false,
      infinite: true,
      speed: 500,
      loop: true,
      autoplay: true,
      slidesToShow: 7,
      slidesToScroll: 1,
      swipeToSlide: true,
      focusOnSelect: true,
      centerMode: true,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 600,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            centerPadding: "60px"
          }
        }
      ]
    };


    return (
    <section className="section our-clients" id="our-clients">
      <Container>
        <Row>
          <Col className="col-12 col-lg-8 offset-lg-2 text-center mb-5 ">
            <p className="h3 text-primary">The Platform of Choice for the Most Visible Brands</p>
          </Col>
        </Row>
      </Container>
      <div className="client-slider">
        <Slider {...settings}  >
          <div className="client-logo">
            <img src="/images/clients/theautoexchange-logo.png" className="img-fluid client-logo-img"/>
          </div>
          <div className="client-logo">
            <img src="/images/clients/calvins-furniture-logo.png" className="img-fluid client-logo-img"/>
          </div>
          <div className="client-logo">
            <img src="/images/clients/buffalosbestflooring-logo.png" className="img-fluid client-logo-img"/>
          </div>
          <div className="client-logo">
            <img src="/images/clients/salon-sorella-logo.png" className="img-fluid client-logo-img"/>
          </div>
          <div className="client-logo">
            <img src="/images/clients/kistner-logo.png" className="img-fluid client-logo-img"/>
          </div>
          <div className="client-logo">
            <img src="/images/clients/approfessionals-logo.jpg" className="img-fluid client-logo-img"/>
          </div>
          <div className="client-logo">
            <img src="/images/clients/coast-classics-logo.png" className="img-fluid client-logo-img"/>
          </div>
          <div className="client-logo">
            <img src="/images/clients/arete-logo.png" className="img-fluid client-logo-img"/>
          </div>
        </Slider>
      </div>
    </section>
)}

 }

export default Clients
