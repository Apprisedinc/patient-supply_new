// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Link from 'next/link';

import Lightbox from 'react-image-lightbox';


// Import images
import img1 from '../../images/smm/post1.png';
import img2 from '../../images/smm/post2.png';
import img3 from '../../images/smm/post3.png';
import img4 from '../../images/smm/post4.png';
import img5 from '../../images/smm/post5.png';
import img6 from '../../images/smm/post6.png';
import img7 from '../../images/smm/post7.png';
import img8 from '../../images/smm/post8.png';
import img9 from '../../images/smm/post9.png';
import img10 from '../../images/smm/post10.png';
import img11 from '../../images/smm/post11.png';
import img12 from '../../images/smm/post12.png';
import img13 from '../../images/smm/post13.png';
import img14 from '../../images/smm/post14.png';
import img15 from '../../images/smm/post15.png';
import img16 from '../../images/smm/post16.png';

//creating array of images for image portfolio
const images = [
    img1, img2,img3,img4,img5,img6,img7,img8,img9,img10,img11,img12,img13,img14,img15,img16
];

class Work extends Component {

    constructor(props) {
        super(props);
        this.state = {
            projects : [
                { image : img1, title : "Social Media"},
                { image : img2, title : "Social Media"},
                { image : img3, title : "Social Media"},
                { image : img4, title : "Social Media"},
                { image : img5, title : "Social Media"},
                { image : img6, title : "Social Media"},
                { image : img7, title : "Social Media"},
                { image : img8, title : "Social Media"},
                { image : img9, title : "Social Media"},
                { image : img10, title : "Social Media"},
                { image : img11, title : "Social Media"},
                { image : img12, title : "Social Media"},
                { image : img13, title : "Social Media"},
                { image : img14, title : "Social Media"},
                { image : img15, title : "Social Media"},
                { image : img16, title : "Social Media"},
            ],
            displayCategory: "All",
            photoIndex: 0,
            isOpen: false,
        }
        this.setCategory.bind(this);
    }

    setCategory(category) {
        this.setState({
          displayCategory: category
        });
    }

    render() {
        const { photoIndex, isOpen } = this.state;
        return (
            <React.Fragment>
                <section className="section bg-light" id="work">
                    <Container className="">
                        <Row className="justify-content-center">
                            <Col xs="12" className="text-center">
                                <div className="section-title">
                                    <h4 className="title mb-4">Our Work</h4>
                                </div>
                            </Col>
                        </Row>
                        <Row className="container-grid projects-wrapper">
                        { this.state.projects
                            .map(({ category, title, image, author, date }, key) => (
                                <Col lg={3} md={6} key={key} className="spacing designing">
                                    <div className="work-container position-relative d-block overflow-hidden rounded mt-3">
                                        <a className="mfp-image d-inline-block" href="#" onClick={(event) => {event.preventDefault(); this.setState({ isOpen: true, photoIndex : key })}} title="" >
                                            <img src={image} className="img-fluid rounded" alt="work" />
                                        </a>
                                    </div>
                                </Col>
                            ))}

                         </Row>
                         {/* lightbox for portfolio images */}
                         { isOpen && (
                                    <Lightbox
                                        mainSrc={images[photoIndex]}
                                        nextSrc={images[(photoIndex + 1) % images.length]}
                                        prevSrc={images[(photoIndex + images.length - 1) % images.length]}
                                        imagePadding={100}
                                        onCloseRequest={() => this.setState({ isOpen: false })}
                                        onMovePrevRequest={() =>
                                        this.setState({
                                            photoIndex: (photoIndex + images.length - 1) % images.length,
                                        })
                                        }
                                        onMoveNextRequest={() =>
                                        this.setState({
                                            photoIndex: (photoIndex + 1) % images.length,
                                        })
                                        }
                                    />
                                    ) }
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Work;
