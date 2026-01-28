import React, { Component } from 'react';

//Star Rating
import StarRatings from 'react-star-ratings';

//Slider
//import OwlCarousel from 'react-owl-carousel';
import Slider from "react-slick";

class ReviewSlider5 extends Component {
    render() {
      var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true
      };

        return (
            <React.Fragment>
                              <Slider
                                    {...settings}
                                >
                                    {
                                        this.props.clients.map((client, key) =>
                                            <div key={key} className="text-center">
                                                <img src={client.image} style={{height:65, width:65}} className="img-fluid avatar avatar-small rounded-pill mx-auto shadow" alt=""/>
                                                <p className="text-light para-dark h5 font-weight-normal font-italic mt-4">" {client.desc} "</p>
                                                <StarRatings
                                                    rating={client.rating}
                                                    starRatedColor="#F17425"
                                                    numberOfStars={5}
                                                    name='rating'
                                                    starDimension = "15px"
                                                    className="list-unstyled mb-0"
                                                />
                                                <p className="h6 text-light title-dark mt-1">{client.name}<small className="text-muted ml-1">{client.post}</small></p>

                                            </div>
                                        )
                                    }
                                </Slider>
            </React.Fragment>
        );
    }
}

export default ReviewSlider5;
