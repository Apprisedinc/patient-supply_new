// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Link from 'next/link';

import Lightbox from 'react-image-lightbox';



// Import images
import img1 from '../../images/work/Fraternities.jpg';
import img2 from '../../images/work/switala.jpg';
import img3 from '../../images/work/Fresh-Wall-Paint.jpg';
import img4 from '../../images/work/mdx.jpg';
import img5 from '../../images/work/LED-Trucks.jpg';
import img6 from '../../images/work/UpState-Steel.jpg';

import img13 from '../../images/work/13.jpg';
import img14 from '../../images/work/14.jpg';
import img15 from '../../images/work/15.jpg';
import img16 from '../../images/work/16.jpg';
import img17 from '../../images/work/17.jpg';
import img18 from '../../images/work/18.jpg';
import img19 from '../../images/work/19.jpg';
import img20 from '../../images/work/20.jpg';

//creating array of images for image portfolio
const images = [
    img1, img2, img6, img4, img5, img3
];

class Work extends Component {

    constructor(props) {
        super(props);
        this.state = {
            projects : [
                { image : img1, title : "Fraternities", category : ["Website Development", "Google Ads PPC"] },
                { image : img2, title : "Switala Berner Construction", category : ["Website Development", "SEO","SMM","Social Ads","Google Ads PPC"] },
                { image : img6, title : "UpState Steel", category : ["Website Development", "SEO", "SMM"] },
                { image : img4, title : "MDX Lacrosse", category : ["SMM","Google Ads PPC"] },
                { image : img5, title : "LED Truck Company", category : ["Website Development", "SEO","Google Ads PPC"] },
                { image : img3, title : "Fresh Wall Paint", category : ["Website Development", "Social Ads"] },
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
                <section className="section">
                {  /*  <Container>
                        <Row>
                            <ul className="col container-filter list-unstyled categories-filter text-center" id="filter">
                                <li className="list-inline-item"><Link  to="#" onClick={() => this.setCategory("All")} className={this.state.displayCategory === "All" ? "categories border d-block text-dark rounded active" : "categories border d-block text-dark rounded" }>All</Link></li>
                                <li className="list-inline-item"><Link to="#" onClick={() => this.setCategory("Website Development")} className={this.state.displayCategory === "Website Development" ? "categories border d-block text-dark rounded active" : "categories border d-block text-dark rounded" } >Website Development</Link></li>
                                <li className="list-inline-item"><Link to="#" onClick={() => this.setCategory("SEO")} className={this.state.displayCategory === "SEO" ?"categories border d-block text-dark rounded active"  : "categories border d-block text-dark rounded" } >SEO</Link></li>
                                <li className="list-inline-item"><Link to="#" onClick={() => this.setCategory("SMM")} className={this.state.displayCategory === "SMM" ? "categories border d-block text-dark rounded active" :"categories border d-block text-dark rounded"  }>SMM</Link></li>
                                <li className="list-inline-item"><Link  to="#" onClick={() => this.setCategory("Social Ads")} className={this.state.displayCategory === "Social Ads" ?  "categories border d-block text-dark rounded active" :  "categories border d-block text-dark rounded" } >Social Ads</Link></li>
                                <li className="list-inline-item"><Link to="#" onClick={() => this.setCategory("Google Ads PPC")} className={this.state.displayCategory === "Google Ads PPC" ?"categories border d-block text-dark rounded active"  : "categories border d-block text-dark rounded" } >Google Ads PPC</Link></li>
                            </ul>
                        </Row>
                    </Container> */
}
                    <Container>
                        <Row className="container-grid projects-wrapper">
                        { this.state.projects
                            .filter(
                                ({ category }) =>
                                category.includes(this.state.displayCategory) || this.state.displayCategory === "All"
                            )
                            .map(({ category, title, image, author, date }, key) => (
                                <Col lg={4} md={6} key={key} className="spacing designing">
                                    <div className="work-container position-relative d-block overflow-hidden rounded mt-3">
                                        <a className="mfp-image d-inline-block" href="#" onClick={(event) => {event.preventDefault(); this.setState({ isOpen: true, photoIndex : key })}}  title="" >
                                            <img src={image} className="img-fluid rounded" alt="work" />
                                            <div className="overlay-work"></div>
                                        </a>
                                        <div className="content personal-port">
                                            <a href="#" className="title text-white d-block font-weight-bold">{title}</a>
                                            <small className="text-light">{category.join(", ")}</small>
                                        </div>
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
