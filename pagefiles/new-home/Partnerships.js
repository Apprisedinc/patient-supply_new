// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Link from 'next/link';

//Import Components
import SectionTitle from "../../components/Shared/section-title";
import Feature from "../../components/Shared/Feature";
import SectionTitleLeft from "../../components/Shared/section-title-left";
import KeyFeatureBox from "../../components/Shared/key-feature-box";
import Counter2 from "../../components/Shared/counter2";

// Modal Video
import ModalVideo from 'react-modal-video';

// import images
import partnerships from '../../images/new-homepage/partnerships.png';
import partnership1 from '../../images/new-homepage/partnership-1.png';
import partnership2 from '../../images/new-homepage/partnership-3.png';
import partnership3 from '../../images/new-homepage/partnership-2.png';
import partnership4 from '../../images/new-homepage/partnership-4.png';
import partnership5 from '../../images/new-homepage/partnership-5.png';

import Asset190 from '../../images/illustrator/Asset190.svg';
import Asset189 from '../../images/illustrator/Asset189.svg';
import Asset186 from '../../images/illustrator/Asset186.svg';
import Asset187 from '../../images/illustrator/Asset187.svg';

class Partnerships extends Component {
    constructor(props) {
        super(props);
        this.state = {
            partnerships: [
                {
                    id: 1,
                    img: partnership1
                },
                {
                    id: 3,
                    img: partnership3
                },
                {
                    id: 4,
                    img: partnership4
                },
                {
                    id: 5,
                    img: partnership5
                },
            ],
        }
    }


    render() {
        return (
            <React.Fragment>
                <section className="section partnerships">
                    <div className="rectangle rectangle-1 "/>
                    <Container className="">
                        <Row className="align-items-center">
                            <Col lg="4">
                                <div className="text-center position-relative">
                                    <img src={partnerships} className=" img-fluid mx-auto d-block" alt="" />
                                </div>
                            </Col>

                            <Col lg="8" className="pt-2 mt-sm-0 pt-sm-0">
                                <div className="section-title ml-lg-4">
                                <p className="h3 text-uppercase text-white mb-2">Partnerships & certifications</p>
                                </div>
                            </Col>
                        </Row>
                        <Row className="mt-5 align-items-center partnership-logos">
                            {this.state.partnerships.map((item) => <div className="item p-3" key={item.id}>
                                <img src={item.img} className="img-fluid"/>
                            </div>)}
                        </Row>
                    </Container> 
                    </section>
            </React.Fragment>
        );
    }
}

export default Partnerships;
