import React, { Component } from 'react';
import { Media, Row, Col } from "reactstrap";
import StarRatings from 'react-star-ratings';

//Slider
import Slider from "react-slick";


class ReviewsSlider extends Component {
    state = {
        responsive: {
            0: {
                items: 1,
            },
            550: {
                items: 1,
            },
            650: {
                items: 2,
            },
            1000: {
                items: 3,
            },
        }
    }
    render() {
        var settings = {
          dots: true,
          infinite: true,
          speed: 500,
          slidesToShow: 3,
          slidesToScroll: 1,
          responsive: [
            {
              breakpoint: 950,
              settings: {
                  slidesToShow: 2,
                }
            },
            {
              breakpoint: 550,
              settings: {
                  slidesToShow: 1,
              }
            }
          ],
          autoplay: true
        };

        return (
            <React.Fragment>

            <Row className="justify-content-center">
                    <Col lg="12">
                    <Slider {...settings}
                        >
                            {
                                this.props.reviews.map((review, key) =>
                                <Media className="customer-testi p-2" key={key} name="clientsreview">
                                    <img src={review.img} style={{height:65, width:65}} className="avatar avatar-small mr-3 rounded shadow" alt=""/>
                                    <Media className="content p-3 shadow rounded bg-white position-relative" body>
                                        <StarRatings
                                            items={3}
                                            rating={review.rating}
                                            starRatedColor="#F17425"
                                            numberOfStars={5}
                                            name='rating'
                                            starDimension = "15px"
                                        />
                                        <p className="text-muted mt-2">" {review.desc} "</p>
                                        <h6 className="text-primary">- {review.name} <small className="text-muted">{review.post}</small></h6>
                                    </Media>
                                </Media>
                                )
                            }
                        </Slider>
                    </Col>
                </Row>
            </React.Fragment>
        );
    }
}

export default ReviewsSlider;
