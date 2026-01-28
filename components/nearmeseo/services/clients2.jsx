import React from 'react'
import Slider from "react-slick";

import { Container, Row, Col,  Form, FormControl, Button } from 'reactstrap'

class Clients extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      nav1: null,
      nav2: null
    };

  }
  componentDidMount() {
  this.setState({
    nav1: this.slider1,
    nav2: this.slider2
  });
}

  render() {
    var settings = {
      dots: false,
      arrows: false,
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
    <section className="section our-clients our-clients-dark" id="clients2">
      <div className="client-slider">
        <Slider {...settings}  >
          <div className="client-logo">
            <img src="/images/clients/theautoexchange.png" className="img-fluid client-logo-img"/>
          </div>
          <div className="client-logo">
            <img src="/images/clients/calvins-furniture.png" className="img-fluid client-logo-img"/>
          </div>
          <div className="client-logo">
            <img src="/images/clients/buffalosbestflooring.png" className="img-fluid client-logo-img"/>
          </div>
          <div className="client-logo">
            <img src="/images/clients/salon-sorella.png" className="img-fluid client-logo-img"/>
          </div>
          <div className="client-logo">
            <img src="/images/clients/kistner.png" className="img-fluid client-logo-img"/>
          </div>
          <div className="client-logo">
            <img src="/images/clients/approfessionals.png" className="img-fluid client-logo-img"/>
          </div>
          <div className="client-logo">
            <img src="/images/clients/coast-classics.png" className="img-fluid client-logo-img"/>
          </div>
          <div className="client-logo">
            <img src="/images/clients/arete.png" className="img-fluid client-logo-img"/>
          </div>
        </Slider>
      </div>
    </section>
)}

 }

export default Clients
