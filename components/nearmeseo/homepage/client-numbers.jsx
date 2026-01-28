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
      autoplay: true,
      slidesToShow: 5,
      slidesToScroll: 1,
      swipeToSlide: true,
      focusOnSelect: true,
      centerMode: true,
      centerPadding: "0px",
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
            centerPadding: "40px"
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
    <section className="section" id="client-numbers">
      <Slider className="flipbox-slider" {...settings} >
              <div className="element flipbox">
                <div className="flipbox-inner">
                  <div className="side outer-side" style={{backgroundImage:"url(/images/clients/buffalosbestflooring.jpg)"}}>
                    <img className="img-fluid logo" src="/images/clients/buffalosbestflooring.png"/>
                  </div>
                  <div className="side inner-side">
                    <div className="number">450%</div>
                    <div className="title">Increase in Listings View</div>
                    <p className="info">Increased search visibility drives in-store traffic and revenue for the Torrid brand.</p>
                    <img className="img-fluid logo" src="/images/clients/buffalosbestflooring.png"/>
                  </div>
                </div>
              </div>
              <div className="element flipbox">
                <div className="flipbox-inner">
                  <div className="side outer-side" style={{backgroundImage:"url(/images/clients/nzlabs.jpg)"}}>
                    <img className="img-fluid logo" src="/images/clients/nzlabs.png"/>
                  </div>
                  <div className="side inner-side">
                    <div className="number">74%</div>
                    <div className="title">Local Page Visibility</div>
                    <p className="info">Increase in click throughs to local pages drives more staffing appointments and revenue.</p>
                    <img className="img-fluid logo" src="/images/clients/nzlabs.png"/>
                  </div>
                </div>
              </div>
              <div className="element flipbox">
                <div className="flipbox-inner">
                  <div className="side outer-side" style={{backgroundImage:"url(/images/clients/freshwallpaint.jpg)"}}>
                    <img className="img-fluid logo" src="/images/clients/freshwallpaint.png"/>
                  </div>
                  <div className="side inner-side">
                    <div className="number">98%</div>
                    <div className="title">Review Response Rate</div>
                    <p className="info">Review responsiveness demonstrates to prospects that Fresh Wall Paint, Clarence, NY's largest Interior & Exterior Professional painters, takes customer feedback seriously.</p>
                    <img className="img-fluid logo" src="/images/clients/freshwallpaint.png"/>
                  </div>
                </div>
              </div>
              <div className="element flipbox">
                <div className="flipbox-inner">
                  <div className="side outer-side" style={{backgroundImage:"url(/images/clients/wheelers-auction.jpg)"}}>
                    <img className="img-fluid logo" src="/images/clients/wheelers-auction.png"/>
                  </div>
                  <div className="side inner-side">
                    <div className="number">75%</div>
                    <div className="title">Local Search Visibility</div>
                    <p className="info">Wheeler Auctions appears in the Google 3-Pack 85% of the time when nearby consumers search "Auctions near me," helping the brand attract more new customers.</p>
                    <img className="img-fluid logo" src="/images/clients/wheelers-auction.png"/>
                  </div>
                </div>
              </div>
              <div className="element flipbox">
                <div className="flipbox-inner">
                  <div className="side outer-side" style={{backgroundImage:"url(/images/clients/buffaloautoskins.jpg)"}}>
                    <img className="img-fluid logo" src="/images/clients/buffaloautoskins-logo.png"/>
                  </div>
                  <div className="side inner-side">
                    <div className="number">47%</div>
                    <div className="title">Paid social Click Increase</div>
                    <p className="info">Highly targeted, locally relevant ads drive big results for Buffalo Auto Skins amid COVID-19 crisis.</p>
                    <img className="img-fluid logo" src="/images/clients/buffaloautoskins-logo.png"/>
                  </div>
                </div>
              </div>
              <div className="element flipbox">
                <div className="flipbox-inner">
                  <div className="side outer-side" style={{backgroundImage:"url(/images/clients/buffalosbestflooring.jpg)"}}>
                    <img className="img-fluid logo" src="/images/clients/buffalosbestflooring.png"/>
                  </div>
                  <div className="side inner-side">
                    <div className="number">450%</div>
                    <div className="title">Increase in Listings View</div>
                    <p className="info">Increased search visibility drives in-store traffic and revenue for the Torrid brand.</p>
                    <img className="img-fluid logo" src="/images/clients/buffalosbestflooring.png"/>
                  </div>
                </div>
              </div>
              <div className="element flipbox">
                <div className="flipbox-inner">
                  <div className="side outer-side" style={{backgroundImage:"url(/images/clients/nzlabs.jpg)"}}>
                    <img className="img-fluid logo" src="/images/clients/nzlabs.png"/>
                  </div>
                  <div className="side inner-side">
                    <div className="number">74%</div>
                    <div className="title">Local Page Visibility</div>
                    <p className="info">Increase in click throughs to local pages drives more staffing appointments and revenue.</p>
                    <img className="img-fluid logo" src="/images/clients/nzlabs.png"/>
                  </div>
                </div>
              </div>
              <div className="element flipbox">
                <div className="flipbox-inner">
                  <div className="side outer-side" style={{backgroundImage:"url(/images/clients/freshwallpaint.jpg)"}}>
                    <img className="img-fluid logo" src="/images/clients/freshwallpaint.png"/>
                  </div>
                  <div className="side inner-side">
                    <div className="number">98%</div>
                    <div className="title">Review Response Rate</div>
                    <p className="info">Review responsiveness demonstrates to prospects that Fresh Wall Paint, Clarence, NY's largest Interior & Exterior Professional painters, takes customer feedback seriously.</p>
                    <img className="img-fluid logo" src="/images/clients/freshwallpaint.png"/>
                  </div>
                </div>
              </div>
              <div className="element flipbox">
                <div className="flipbox-inner">
                  <div className="side outer-side" style={{backgroundImage:"url(/images/clients/wheelers-auction.jpg)"}}>
                    <img className="img-fluid logo" src="/images/clients/wheelers-auction.png"/>
                  </div>
                  <div className="side inner-side">
                    <div className="number">75%</div>
                    <div className="title">Local Search Visibility</div>
                    <p className="info">Wheeler Auctions appears in the Google 3-Pack 85% of the time when nearby consumers search "Auctions near me," helping the brand attract more new customers.</p>
                    <img className="img-fluid logo" src="/images/clients/wheelers-auction.png"/>
                  </div>
                </div>
              </div>
              <div className="element flipbox">
                <div className="flipbox-inner">
                  <div className="side outer-side" style={{backgroundImage:"url(/images/clients/buffaloautoskins.jpg)"}}>
                    <img className="img-fluid logo" src="/images/clients/buffaloautoskins-logo.png"/>
                  </div>
                  <div className="side inner-side">
                    <div className="number">47%</div>
                    <div className="title">Paid social Click Increase</div>
                    <p className="info">Highly targeted, locally relevant ads drive big results for Buffalo Auto Skins amid COVID-19 crisis.</p>
                    <img className="img-fluid logo" src="/images/clients/buffaloautoskins-logo.png"/>
                  </div>
                </div>
              </div>
            </Slider>

    </section>
)}

 }

export default Clients
