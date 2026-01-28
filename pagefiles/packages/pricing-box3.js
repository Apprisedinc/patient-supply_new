import React, { Component } from 'react';
import { Col } from 'reactstrap';
import Link from 'next/link';

import Slider from "react-slick";


class PricingBox2 extends Component {
    constructor(props) {
      super(props);
    }

    render() {
      var settings = {
            dots: true,
            arrows: true,
            speed: 500,
            slidesToShow: 3,
            slidesToScroll: 3,
            initialSlide: 0,
            infinite: true,
            centerMode: true,

            centerPadding: "40px",

            responsive: [
              {
                breakpoint: 1024,
                settings: {
                  slidesToShow: 3,
                  slidesToScroll: 3,
                  infinite: true,
                  dots: true
                }
              },
              {
                breakpoint: 768,
                settings: {
                  slidesToShow: 2,
                  slidesToScroll: 2,
                  initialSlide: 2
                }
              },
              {
                breakpoint: 480,
                settings: {
                  slidesToShow: 1,
                  slidesToScroll: 1,
                  initialSlide: 1,

                }
              }
            ]
          };

        return (
            <React.Fragment>
            <Slider
                  {...settings}
              >
                  {
                    this.props.pricings.map((pricing, key) =>
                            <div  key={key} className={ pricing.id === 1 ? "p-2 p-sm-3" : "p-2 p-sm-3"}>
                                <div  data-aos="zoom-in" data-aos-duration="800" data-aos-delay={0 + 50*key} className={ pricing.isActive ? "pricing-rates starter-plan shadow bg-white pt-5 pb-5 p-4 rounded text-center" : "pricing-rates pt-5 pb-5 p-4 rounded text-center"}>
                                    {pricing.icon &&
                                      <img className="price-icon mb-3" src={pricing.icon}/>
                                    }
                                    {pricing.img &&
                                      <img className="price-img img-fluid rounded mb-3" src={pricing.img}/>
                                    }
                                    <p className="h3 font-weight-normal mb-0">{pricing.title}</p>
                                    <div className="d-flex justify-content-center mb-2">
                                        <span className="price-icon mb-0 ">$</span>
                                        <span className="price h3 mb-0 text-primary ">{pricing.price}</span>
                                    </div>
                                    <a href="" onClick={this.props.action} className={pricing.isGreen ? "btn btn-success mb-3 d-block d-md-inline-block" : "btn btn-primary mb-3 d-block d-md-inline-block"}>{pricing.buttonText}</a>
                                </div>
                            </div>
                    )
                }
                </Slider>

            </React.Fragment>
        );
    }
}

export default PricingBox2;
