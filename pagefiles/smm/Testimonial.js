// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';

//Import Components
import ReviewSlider5 from "./review-slider5";
import SectionTitle from "../../components/Shared/section-title";

//import images
import img3 from '../../images/3.jpg';
import client1 from "../../images/client/01.jpg";
import client2 from "../../images/client/02.jpg";
import client3 from "../../images/client/03.jpg";
import client4 from "../../images/client/04.jpg";
import client5 from "../../images/client/05.jpg";
import client6 from "../../images/client/06.jpg";

class Testi extends Component {

    constructor(props) {
        super(props);
        this.state = {
            clients : [
              { id : 1, image : client4, name : "David Berner" , post : "Owner", rating : 5, desc : "Since partnering with Apprised Marketing my company has grown over 200% in the last year.  They help me generate calls to our office every day using google paid ads and search engine optimization!  Thank you RP!" },
              { id : 2, image : client6, name : "Jeremy Mattoon" , post : "Owner / Head Coach", rating : 5, desc : "Our not for profit worked with Apprised Marketing to help us get more sign-ups.   After developing us a stunning website, they executed on getting us on the top of google for our niche." },
              { id : 3, image : client3, name : "Buffalo Bead Bar" , post : "Owner", rating : 5, desc : "Apprised Marketing took our e-commerce store and increased conversions by over 135% in just 1 month!  We will continue to work with Apprised Marketing as we grow..." },
            ]
        }
    }

    render() {
        return (
            <React.Fragment>
                <section className="section" style={{ background: `url(${img3}) center center` }}>
                    <div className="bg-overlay"></div>
                    <Container>
                        <Row className="pt-5 pb-5 justify-content-center">
                            <Col lg="8" className="text-center text-white">
                              <SectionTitle title="Clients' Feedback" desc="" />
                                <ReviewSlider5 clients={this.state.clients} items={1} />
                            </Col>
                        </Row>
                    </Container>
                </section>
                <div className="position-relative">
                    <div className="shape overflow-hidden text-white">
                        <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
                        </svg>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}

export default Testi;
