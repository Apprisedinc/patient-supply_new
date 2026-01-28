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

    var settings2 = {
      dots: false,
      arrows: false,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      swipeToSlide: true,
      focusOnSelect: true,
    };

    return (
    <section className={this.props.nospace ?"section nospace" : "section"} id="clients">
      <div className="client-slider">
        <Slider {...settings}  asNavFor={this.state.nav2}
          ref={slider => (this.slider1 = slider)}   >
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
      <div className="phone-block">
        <div className="phone">
            <Slider className="phone-inner" {...settings2}  asNavFor={this.state.nav1}  ref={slider => (this.slider2 = slider)}>
            <div className="element phone-slide">
               <div className="phone-map-box search-input"  data-aos="fade-right">
                 Used cars near me
               </div>
               <div className="phone-logo-box"  data-aos="fade-right" data-aos-delay="150">
                <img src="/images/clients/theautoexchange-logo.png" className="img-fluid client-logo-img" />
               </div>
               <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="300">
                 <Row className="row align-items-center">
                  <Col xs="3"><img src="/images/clients/theautoexchange-logo.png" className="img-fluid client-logo-img"/></Col>
                  <Col xs="9">
                    <div className="title">The Auto Exchange</div>
                    <div className="stars">
                      <span className="count">(25)</span>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                    </div>
                    <div className="address">5110 Main St.<br/>NY 14001</div>
                  </Col>
                 </Row>
               </div>
               <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="400">
                 <Row className="row align-items-center">
                  <Col xs="3"><div className="logo-letter">K</div></Col>
                  <Col xs="9">
                    <div className="title">Klasy Kar Sales</div>
                    <div className="stars">
                      <span className="count">(3)</span>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star-no.svg" className="img-fluid star empty"/>
                      <img src="/images/star-no.svg" className="img-fluid star empty"/>
                    </div>
                    <div className="address">12072 Main St.<br/>NY 14001</div>
                  </Col>
                 </Row>
               </div>
               <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="500">
                 <Row className="row align-items-center">
                  <Col xs="3"><div className="logo-letter">C</div></Col>
                  <Col xs="9">
                    <div className="title">Car Factory</div>
                    <div className="stars">
                      <span className="count">(1)</span>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star-half.svg" className="img-fluid star half"/>
                      <img src="/images/star-no.svg" className="img-fluid star empty"/>
                      <img src="/images/star-no.svg" className="img-fluid star empty"/>
                      <img src="/images/star-no.svg" className="img-fluid star empty"/>
                    </div>
                    <div className="address">10589 Main St.<br/>NY 14001</div>
                  </Col>
                 </Row>
               </div>
             </div>
            <div className="element phone-slide">
               <div className="phone-map-box search-input"  data-aos="fade-right">
                 Furniture store near me
               </div>
               <div className="phone-logo-box"  data-aos="fade-right" data-aos-delay="150">
                <img src="/images/clients/calvins-furniture-logo.png" className="img-fluid client-logo-img" />
               </div>
               <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="300">
                 <Row className="row align-items-center">
                  <Col xs="3"><img src="/images/clients/calvins-furniture-logo.png" className="img-fluid client-logo-img"/></Col>
                  <Col xs="9">
                    <div className="title">Calvins Furniture</div>
                    <div className="stars">
                      <span className="count">(66)</span>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                    </div>
                    <div className="address">5301 Transit Rd,<br/>NY 14221</div>
                  </Col>
                 </Row>
               </div>
               <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="400">
                 <Row className="row align-items-center">
                  <Col xs="3"><div className="logo-letter">D</div></Col>
                  <Col xs="9">
                    <div className="title">Dave the Cabinet Guy</div>
                    <div className="stars">
                      <span className="count">(3)</span>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star-half.svg" className="img-fluid star half"/>
                      <img src="/images/star-no.svg" className="img-fluid star empty"/>
                      <img src="/images/star-no.svg" className="img-fluid star empty"/>
                    </div>
                    <div className="address">5820 Main St.<br/>NY 14221</div>
                  </Col>
                 </Row>
               </div>
               <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="500">
                 <Row className="row align-items-center">
                  <Col xs="3"><div className="logo-letter">J</div></Col>
                  <Col xs="9">
                    <div className="title">JCPenney Home Store</div>
                    <div className="stars">
                      <span className="count">(1)</span>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star-no.svg" className="img-fluid star empty"/>
                      <img src="/images/star-no.svg" className="img-fluid star empty"/>
                      <img src="/images/star-no.svg" className="img-fluid star empty"/>
                    </div>
                    <div className="address">10589 Main St.<br/>NY 14001</div>
                  </Col>
                 </Row>
               </div>
             </div>
            <div className="element phone-slide">
               <div className="phone-map-box search-input"  data-aos="fade-right">
                 Flooring near me
               </div>
               <div className="phone-logo-box"  data-aos="fade-right" data-aos-delay="150">
                <img src="/images/clients/buffalosbestflooring-logo.png" className="img-fluid client-logo-img" />
               </div>
               <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="300">
                 <Row className="row align-items-center">
                  <Col xs="3"><img src="/images/clients/buffalosbestflooring-logo.png" className="img-fluid client-logo-img"/></Col>
                  <Col xs="9">
                    <div className="title">Buffalo’s Best Flooring</div>
                    <div className="stars">
                      <span className="count">(28)</span>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                    </div>
                    <div className="address">10155 Main St.<br/>NY 14031</div>
                  </Col>
                 </Row>
               </div>
               <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="400">
                 <Row className="row align-items-center">
                  <Col xs="3"><div className="logo-letter">C</div></Col>
                  <Col xs="9">
                    <div className="title">Custom Carpet Cleaners</div>
                    <div className="stars">
                      <span className="count">(17)</span>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star-half.svg" className="img-fluid star half"/>
                      <img src="/images/star-no.svg" className="img-fluid star empty"/>
                      <img src="/images/star-no.svg" className="img-fluid star empty"/>
                    </div>
                    <div className="address">5085 Transit rd.<br/>NY 14031</div>
                  </Col>
                 </Row>
               </div>
               <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="500">
                 <Row className="row align-items-center">
                  <Col xs="3"><div className="logo-letter">D</div></Col>
                  <Col xs="9">
                    <div className="title">Designer Floors & Cabinets</div>
                    <div className="stars">
                      <span className="count">(1)</span>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star.svg" className="img-fluid star"/>
                      <img src="/images/star-no.svg" className="img-fluid star empty"/>
                      <img src="/images/star-no.svg" className="img-fluid star empty"/>
                      <img src="/images/star-no.svg" className="img-fluid star empty"/>
                    </div>
                    <div className="address">7470 Transit Rd.<br/>NY 14031</div>
                  </Col>
                 </Row>
               </div>
             </div>
             <div className="element phone-slide">
                <div className="phone-map-box search-input"  data-aos="fade-right">
                  Salon near me
                </div>
                <div className="phone-logo-box"  data-aos="fade-right" data-aos-delay="150">
                 <img src="/images/clients/salon-sorella-logo.png" className="img-fluid client-logo-img" />
                </div>
                <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="300">
                  <Row className="row align-items-center">
                   <Col xs="3"><img src="/images/clients/salon-sorella-logo.png" className="img-fluid client-logo-img"/></Col>
                   <Col xs="9">
                     <div className="title">Salon Sorella</div>
                     <div className="stars">
                       <span className="count">(11)</span>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                     </div>
                     <div className="address">10070 Main St.<br/>NY 14031</div>
                   </Col>
                  </Row>
                </div>
                <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="400">
                  <Row className="row align-items-center">
                   <Col xs="3"><div className="logo-letter">Y</div></Col>
                   <Col xs="9">
                     <div className="title">Your Mane Destination</div>
                     <div className="stars">
                       <span className="count">(3)</span>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                     </div>
                     <div className="address">10370 Main St.<br/>NY 14031</div>
                   </Col>
                  </Row>
                </div>
                <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="500">
                  <Row className="row align-items-center">
                   <Col xs="3"><div className="logo-letter">L</div></Col>
                   <Col xs="9">
                     <div className="title">Lil’ Angel Salon</div>
                     <div className="stars">
                       <span className="count">(1)</span>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star-half.svg" className="img-fluid star half"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                     </div>
                     <div className="address">5955 Shimerville rd.<br/>NY 14031</div>
                   </Col>
                  </Row>
                </div>
              </div>
             <div className="element phone-slide">
                <div className="phone-map-box search-input"  data-aos="fade-right">
                  Precast concrete near me
                </div>
                <div className="phone-logo-box"  data-aos="fade-right" data-aos-delay="150">
                 <img src="/images/clients/kistner-logo.png" className="img-fluid client-logo-img" />
                </div>
                <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="300">
                  <Row className="row align-items-center">
                   <Col xs="3"><img src="/images/clients/kistner-logo.png" className="img-fluid client-logo-img"/></Col>
                   <Col xs="9">
                     <div className="title">Kistner Concrete</div>
                     <div className="stars">
                       <span className="count">(23)</span>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                     </div>
                     <div className="address">5301 Transit Rd.<br/>NY 14094</div>
                   </Col>
                  </Row>
                </div>
                <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="400">
                  <Row className="row align-items-center">
                   <Col xs="3"><div className="logo-letter">A</div></Col>
                   <Col xs="9">
                     <div className="title">American Concrete</div>
                     <div className="stars">
                       <span className="count">(6)</span>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                     </div>
                     <div className="address">500 Richfield St.<br/>NY 14094</div>
                   </Col>
                  </Row>
                </div>
                <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="500">
                  <Row className="row align-items-center">
                   <Col xs="3"><div className="logo-letter">D</div></Col>
                   <Col xs="9">
                     <div className="title">Dynamic Concrete WNY</div>
                     <div className="stars">
                       <span className="count">(2)</span>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                     </div>
                     <div className="address">162 Caledonia St<br/>NY 14094</div>
                   </Col>
                  </Row>
                </div>
              </div>
             <div className="element phone-slide">
                <div className="phone-map-box search-input"  data-aos="fade-right">
                  Staffing agency near me
                </div>
                <div className="phone-logo-box"  data-aos="fade-right" data-aos-delay="150">
                 <img src="/images/clients/approfessionals-logo.jpg" className="img-fluid client-logo-img" />
                </div>
                <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="300">
                  <Row className="row align-items-center">
                   <Col xs="3"><img src="/images/clients/approfessionals-logo.jpg" className="img-fluid client-logo-img"/></Col>
                   <Col xs="9">
                     <div className="title">AP Professionals</div>
                     <div className="stars">
                       <span className="count">(24)</span>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                     </div>
                     <div className="address">5110 Main St.<br/>NY 14221</div>
                   </Col>
                  </Row>
                </div>
                <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="400">
                  <Row className="row align-items-center">
                   <Col xs="3"><div className="logo-letter">P</div></Col>
                   <Col xs="9">
                     <div className="title">Personal Resource Inc</div>
                     <div className="stars">
                       <span className="count">(2)</span>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star-half.svg" className="img-fluid star half"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                     </div>
                     <div className="address">5500 Main St.<br/>NY 14221</div>
                   </Col>
                  </Row>
                </div>
                <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="500">
                  <Row className="row align-items-center">
                   <Col xs="3"><div className="logo-letter">F</div></Col>
                   <Col xs="9">
                     <div className="title">Future Executive Personnel</div>
                     <div className="stars">
                       <span className="count">(1)</span>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star-half.svg" className="img-fluid star half"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                     </div>
                     <div className="address">300 International Dr.<br/>NY 14221</div>
                   </Col>
                  </Row>
                </div>
              </div>
             <div className="element phone-slide">
                <div className="phone-map-box search-input"  data-aos="fade-right">
                  Classic car restoration near me
                </div>
                <div className="phone-logo-box"  data-aos="fade-right" data-aos-delay="150">
                 <img src="/images/clients/coast-classics-logo.png" className="img-fluid client-logo-img" />
                </div>
                <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="300">
                  <Row className="row align-items-center">
                   <Col xs="3"><img src="/images/clients/coast-classics-logo.png" className="img-fluid client-logo-img"/></Col>
                   <Col xs="9">
                     <div className="title">Coast Classics</div>
                     <div className="stars">
                       <span className="count">(22)</span>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                     </div>
                     <div className="address">63 Calle Edison St.<br/>Spain 29680</div>
                   </Col>
                  </Row>
                </div>
                <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="400">
                  <Row className="row align-items-center">
                   <Col xs="3"><div className="logo-letter">C</div></Col>
                   <Col xs="9">
                     <div className="title">Classic Cars Jarma</div>
                     <div className="stars">
                       <span className="count">(2)</span>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                     </div>
                     <div className="address">6 Calle Del Jarama St<br/>Spain 29680</div>
                   </Col>
                  </Row>
                </div>
                <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="500">
                  <Row className="row align-items-center">
                   <Col xs="3"><div className="logo-letter">R</div></Col>
                   <Col xs="9">
                     <div className="title">Restomod</div>
                     <div className="stars">
                       <span className="count">(2)</span>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/sta-half.svg" className="img-fluid star half"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                     </div>
                     <div className="address">5 Asturias Av.<br/>Spain 29680</div>
                   </Col>
                  </Row>
                </div>
              </div>
             <div className="element phone-slide">
                <div className="phone-map-box search-input"  data-aos="fade-right">
                  Sports management near me
                </div>
                <div className="phone-logo-box"  data-aos="fade-right" data-aos-delay="150">
                 <img src="/images/clients/arete-logo.png" className="img-fluid client-logo-img" />
                </div>
                <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="300">
                  <Row className="row align-items-center">
                   <Col xs="3"><img src="/images/clients/arete-logo.png" className="img-fluid client-logo-img"/></Col>
                   <Col xs="9">
                     <div className="title">Arete Sport</div>
                     <div className="stars">
                       <span className="count">(64)</span>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                     </div>
                     <div className="address">2685 Vikings Cir.<br/>MN 55121</div>
                   </Col>
                  </Row>
                </div>
                <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="400">
                  <Row className="row align-items-center">
                   <Col xs="3"><div className="logo-letter">S</div></Col>
                   <Col xs="9">
                     <div className="title">Strike Zone Sports</div>
                     <div className="stars">
                       <span className="count">(13)</span>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star-half.svg" className="img-fluid star half"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                     </div>
                     <div className="address">1959 Shawnee Rd.<br/>MN 55121</div>
                   </Col>
                  </Row>
                </div>
                <div className="phone-map-box search-result" data-aos="fade-right" data-aos-delay="500">
                  <Row className="row align-items-center">
                   <Col xs="3"><div className="logo-letter">W</div></Col>
                   <Col xs="9">
                     <div className="title">Wave Management</div>
                     <div className="stars">
                       <span className="count">(2)</span>
                       <img src="/images/star.svg" className="img-fluid star"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                       <img src="/images/star-no.svg" className="img-fluid star empty"/>
                     </div>
                     <div className="address">3432 Denmark Ave.<br/>MN 55121</div>
                   </Col>
                  </Row>
                </div>
              </div>
            </Slider>

        </div>
      </div>
    </section>
)}

 }

export default Clients
