// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col, Button } from 'reactstrap';

// Import Generic components
import Work from './Work';
import Process from './section';
import ContactForm from '../homepage/ContactForm';
import Modal from '../homepage/modal';
import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'

import AOS from 'aos';

const PHONE = '7168170346';

class Index extends Component {
    constructor(props) {
        super(props);
        this.state = {
            modal: false,
            aos: false,
        };
        this.toggleModal = this.toggleModal.bind(this);
    }

    toggleModal() {
        this.setState((prev) => ({ modal: !prev.modal }));
    }

    componentDidMount() {
        document.body.classList = "";

        if (!this.state.aos) {
            AOS.init();
            this.setState({
                aos: true
            });

        }
        AOS.refresh();

    }


    render() {

        return (
            <React.Fragment>
                <Head>
                    <title>Case Studies - Apprised Marketing</title>
                    <link rel='icon' href='/favicon.ico' />
                </Head>

                <Nav />
                {/* Work  */}
                <Process />
                {/* Work  */}
                <Work cases={this.props.cases} />
                {/* Want to see more CTA */}
                <section className="section case-studies-cta pt-5 pb-5 overflow-visible">
                    <Container>
                        <Row>
                            <Col className="text-center">
                                <p className="h3 mb-4">Want to see more of our work?</p>
                                <p className="text-muted mb-4">Reach out — we'd love to hear about your project.</p>
                                <div className="d-flex flex-wrap justify-content-center align-items-center case-studies-cta-btns">
                                    <Button color="primary" size="lg" onClick={this.toggleModal} className="mb-2 mr-2 mr-sm-3 px-4 case-studies-cta-btn">
                                        Reach Out
                                    </Button>
                                    <Button tag="a" href={`tel:${PHONE}`} color="primary" outline size="lg" className="mb-2 px-4 case-studies-cta-btn">
                                        Call Now
                                    </Button>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </section>
                <div className="position-relative">
                    <div className=" shape text-light">
                        <svg xmlns="http://www.w3.org/2000/svg" width="2100" height="73" viewBox="0 0 2100 73" fill="none">
                            <path d="M0.5 0.5C982 162 2099.5 0.5 2099.5 0.5H0.5Z" fill="white" />
                        </svg>
                    </div>
                </div>

                <ContactForm />
                <Footer />
                <Modal modal={this.state.modal} action={this.toggleModal} />
            </React.Fragment>
        );
    }
}

export default Index;
