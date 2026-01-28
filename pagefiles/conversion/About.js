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
import bg from '../../images/conversion/book-bg.jpg';
import videoIcon from '../../images/conversion/video-icon.png';
import about from '../../images/conversion/book-video.jpg';
import dots from '../../images/conversion/book-dots.png';

class Features extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isOpen: false,
        }
        this.openModal = this.openModal.bind(this);
    }

    openModal(e) {
        e.preventDefault();
        this.setState({ isOpen: true })
    }

    componentDidMount(){
        var featureboxes = document.getElementsByName("featurebox");
        for(var i=0; i<featureboxes.length; i++) {
            featureboxes[i].classList.add("mt-5");
        }

        var keyfeatures = document.getElementsByName("keyfeature");
        for(var j=0; j<keyfeatures.length; j++) {
            keyfeatures[j].classList.remove("mt-4");
            keyfeatures[j].classList.remove("pt-2");
            keyfeatures[j].classList.add("mb-4");
            keyfeatures[j].classList.add("pb-2");
        }
    }
    render() {
        return (
            <React.Fragment>
                <section className="section conversion-explained">
{/*                     <ModalVideo channel='youtube' isOpen={this.state.isOpen} videoId='BuCaPK4F27Y' onClose={() => this.setState({isOpen: false})} />
 */}                    <ModalVideo channel='youtube' isOpen={this.state.isOpen} videoId='6rwd7JgT9R8' onClose={() => this.setState({isOpen: false})} />
                    <div className="half-bg" style={{backgroundImage: "url("+bg+")"}}>
                      <div class="circles circle-1"></div>
                    </div>
                    <Container fluid className="">
                        <Row className="align-items-center">
                            <Col lg={{size:"3", offset:1}} offset-lg="1" md="5">
                              <div className="section-title">
                                <p className="explained-title text-white mb-4 ">The Conversion Driven Website Explained</p>
                                  <Link href="/book"><a className="btn btn-light mt-3 text-primary d-none d-lg-inline-block">Book Strategy Call</a></Link>
                              </div>

                            </Col>

                            <Col lg={{size:"6", offset:0}} md="5" className="mt-4 pt-2 mt-sm-0 pt-sm-0">
                                <div className="position-relative image-block"  data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200">
                                    <img src={about} className="w-100 img-fluid mx-auto d-block" alt="" />
                                    <div className="overlay"/>
                                    <div className="play-icon">
                                        <a href="#" onClick={this.openModal}  className="">
                                            <img src={videoIcon}/>
                                        </a>
                                    </div>
                                </div>
                                <img src={dots} className=" mover book-dots" alt="" />

                            </Col>
                            <Col lg="1" md="1" className=" mt-sm-0 pt-sm-0 d-none d-lg-block">
                              <p className="framework-explained h5 text-primary mb-0 ml-0">CONVERSION FRAMEWORK</p>


                            </Col>

                            <Col className="d-lg-none mt-5">
                              <Link href="/marketing-assessment"><a className="btn btn-light  text-primary d-block mx-auto">Yes, I want to book a FREE Strategy Call</a></Link> 

                            </Col>

                        </Row>
                    </Container>
                    </section>
            </React.Fragment>
        );
    }
}

export default Features;
