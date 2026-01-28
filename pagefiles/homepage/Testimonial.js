// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';

//Import Components
import ReviewSlider5 from "./review-slider5";
import SectionTitle from "../../components/Shared/section-title";

//import images
import img3 from '../../images/3.jpg';
import client1 from "../../images/client/gabriellekistner.jpg";
import client2 from "../../images/client/mattgrazia.jpg";
import client3 from "../../images/client/taylorschiappa.jpg";

class Testi extends Component {

    constructor(props) {
        super(props);
        this.state = {
            clients : [
              { id : 1, image : client1, name : "Gabrielle Kistner" , post : "Kistner Concrete", rating : 5, desc : "Working with Apprised Marketing has really helped our websites overall appearance and functionality. Hudson and his team took the time to learn about our business and what we wanted out of a new website. With over 200 products on our new website they were able to develop a user friendly layout to help our customers find exactly what they are looking for." },
              { id : 2, image : client2, name : "Matt Grazia" , post : "AMG Party Rentals", rating : 5, desc : "Hudson was awesome to work with. He responds quickly and does outstanding work. He goes above and beyond to give you the tools you need to help your business succeed. I would recommend him to anyone." },
              { id : 3, image : client3, name : "Taylor Schiappa" , post : "Buffalo Bead Bar", rating : 5, desc : "I am so happy with my site www.buffalobeadbar.com by Hudson Weil! He was so great with communicating with me through the whole process to bring my vision to life. Not only did he add digital value but his creative input was wonderful. I highly recommend him and his company. He will assist in so many ways to bring value to your business from the start to the finish of the project!" },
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
                              <SectionTitle isWhite={true} title="What Our Clients Are Saying" desc="Apprised Marketing helps businesses reach their target audiences. Hear how we have helped our clients overcome the most difficult business challenges." />
                                <ReviewSlider5 clients={this.state.clients} items={1} />
                            </Col>
                        </Row>
                    </Container>
                </section>
                {this.props.hideDivider?"":
                <div className="position-relative">
                    <div className="shape overflow-hidden text-white">
                        <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
                        </svg>
                    </div>
                </div>}
            </React.Fragment>
        );
    }
}

export default Testi;
