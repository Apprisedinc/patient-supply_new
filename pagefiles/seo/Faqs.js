// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col, Collapse, Card, CardBody, CardHeader, Badge } from 'reactstrap';

//Import Componenets
import Counter2 from "../../components/Shared/counter2";

//import images
import Asset190 from '../../images/illustrator/Asset190.svg';
import Asset189 from '../../images/illustrator/Asset189.svg';
import Asset192 from '../../images/illustrator/Asset192.svg';
import Asset187 from '../../images/illustrator/Asset187.svg';
import faq from '../../images/illustrator/faq.svg';

// Modal Video
import ModalVideo from 'react-modal-video'

class Faqs extends Component {

    constructor(props) {
        super(props);
        this.state = {
            counters : [
                { title : "Happy Client", image : Asset190, start : 0, value : 97, postfix : "%" },
                { title : "Awards", image : Asset189, start : 0, value : 15, postfix : "+" },
                { title : "Job Placement", image : Asset192, start : 0, value : 2, postfix : "K" },
                { title : "Project Complete", image : Asset187, start : 0, value : 98, postfix : "%" },
            ],
            isOpen: false,
            collapse1 : true
        }
        this.openModal = this.openModal.bind(this)
    }

    openModal() {
        this.setState({ isOpen: true })
    }

    render() {
        return (
            <React.Fragment>
                <section className="section ">
                    <Container>
                        <Row className="justify-content-center">
                            <Col className="text-center">
                                <div className="section-title mb-4 pb-2">
                                    <p className="h4 title mb-4"><span className="text-primary">Apprised</span> Marketing SEO Services FAQ</p>
                                    <p className="text-muted para-desc mx-auto mb-0">Start working with <span className="text-primary">Apprised</span> Marketing that can provide everything you need to generate awareness, drive traffic, connect.</p>
                                </div>
                            </Col>
                        </Row>

                        <Row className="align-items-center">
                            <Col lg="7" md="6">
                                <div className="faq-content mr-lg-5">
                                    <div className="accordion" id="accordionExample">
                                        <Card className="border rounded shadow mb-2">
                                            <a  href="#" onClick={() => this.setState({collapse1 : !this.state.collapse1,collapse3 : false, collapse2 : false,collapse4 : false})} className={this.state.collapse1 ? "faq position-relative text-primary" :  "faq position-relative text-dark" } >
                                                <CardHeader className="bg-light p-3">
                                                    <p className="h4 title mb-0 faq-question"> How Do I Know If My company qualifies for your SEO services? </p>
                                                </CardHeader>
                                            </a>
                                            <Collapse isOpen={this.state.collapse1}>
                                                <CardBody>
                                                    <p className="text-muted mb-0 faq-ans">You can simply make an inquiry and we will analyze the current situation of your business or company and assess whether it fits with the kind of businesses we are experienced working with.</p>
                                                </CardBody>
                                            </Collapse>
                                        </Card>
                                        <Card className="border rounded shadow mb-2">
                                        <a  href onClick={() => this.setState({collapse2 : !this.state.collapse2,collapse3 : false, collapse4 : false,collapse1 : false})} className={this.state.collapse2 ? "faq position-relative text-primary" :  "faq position-relative text-dark" }>
                                                <CardHeader className="bg-light p-3">
                                                    <p className="h4 title mb-0 faq-question"> What happens when I send a request? </p>
                                                </CardHeader>
                                            </a>
                                            <Collapse isOpen={this.state.collapse2}>
                                                <CardBody>
                                                    <p className="text-muted mb-0 faq-ans">As soon as we can, we will take a look at your request, analyze and assess your business and if you qualify to be our client, we will contact you for the next steps.</p>
                                                </CardBody>
                                            </Collapse>
                                        </Card>

                                        <Card className="border rounded shadow mb-2">
                                        <a  href onClick={() => this.setState({collapse3 : !this.state.collapse3,collapse4 : false, collapse2 : false,collapse1 : false})} className={this.state.collapse3 ? "faq position-relative text-primary" :  "faq position-relative text-dark" }>
                                                <CardHeader className="bg-light p-3">
                                                    <p className="h4 title mb-0 faq-question">Will I be able to evaluate the results?</p>
                                                </CardHeader>
                                            </a>
                                            <Collapse isOpen={this.state.collapse3}>
                                                <CardBody>
                                                    <p className="text-muted mb-0 faq-ans">You will get detailed reports and updates on the campaign and you'll be able to discuss results with the members of our qualified team.</p>
                                                </CardBody>
                                            </Collapse>
                                        </Card>

                                        <Card className="rounded shadow mb-0">
                                        <a  href="#" onClick={() => this.setState({collapse4 : !this.state.collapse4, collapse3 : false, collapse2 : false,collapse1 : false})} className={this.state.collapse4 ? "faq position-relative text-primary" :  "faq position-relative text-dark" }>
                                                <CardHeader className="bg-light p-3">
                                                    <p className="h4 title mb-0 faq-question">How Can I See How My Site Is Currently Ranking? </p>
                                                </CardHeader>
                                            </a>
                                            <Collapse isOpen={this.state.collapse4}>
                                                <CardBody>
                                                    <p className="text-muted mb-0 faq-ans">Contact us now and we will give you a detailed report of your website before getting started.</p>
                                                </CardBody>
                                            </Collapse>
                                        </Card>
                                    </div>
                                </div>
                            </Col>

                            <Col lg="5" md="6" className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                                <img src={faq} alt="" />
                            </Col>
                        </Row>
                    </Container>

                </section>
            </React.Fragment>
        );
    }
}

export default Faqs;
