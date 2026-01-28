// React Basic and Bootstrap
import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Alert, Form, FormGroup, Input, Label } from 'reactstrap';

//Import components
import PageBreadcrumb from "../../components/Shared/page-breadcrumb";
import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'

class PageJobApply extends Component {

    constructor(props) {
        super(props);
        this.state = {
            pathItems : [
                //id must required
                { id : 1, name : "Home", link : "/" },
                { id : 2, name : "Careers", link : "/career" },
                { id : 3, name : "Apply to Job" },
            ],
            jobDetails : false
        }
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    handleSubmit(event) {
        event.preventDefault();
        this.setState({jobDetails : true});
    }

    componentDidMount() {
        window.addEventListener("scroll", this.scrollNavigation, true);
    }

     // Make sure to remove the DOM listener when the component is unmounted.
     componentWillUnmount() {
        window.removeEventListener("scroll",this.scrollNavigation, true);
     }

    scrollNavigation = () => {
        var doc = document.documentElement;
        var top = (window.pageYOffset || doc.scrollTop) - (doc.clientTop || 0);
        if (top > 80) {
            document.getElementById('topnav').classList.add('nav-sticky');
        }
        else {
            document.getElementById('topnav').classList.remove('nav-sticky');
        }
    }


    render() {

        return (
            <React.Fragment>
                {/* breadcrumb */}
                <Head>
                  <title>Apply To Job - Apprised Marketing</title>
                  <link rel='icon' href='/favicon.ico' />
                </Head>

                <Nav />

                <PageBreadcrumb title="Job Apply Form" pathItems = {this.state.pathItems} />
                <div className="position-relative">
                    <div className="shape overflow-hidden text-white">
                        <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
                        </svg>
                    </div>
                </div>
                <section className="section">
                    <Container>
                        <Row className="justify-content-center">
                            <Col lg={10} md={7}>
                                <div className="custom-form">
                                <Alert color="info" isOpen={this.state.jobDetails} toggle={()=>{ this.setState({jobDetails : !this.state.jobDetails}) }}>
                                    Job Details Send successfully.
                                </Alert>
                                <Form onSubmit={this.handleSubmit} className="rounded shadow p-4">
                                    <Row>
                                        <Col md="6" >
                                            <FormGroup className="position-relative">
                                                <Label>First Name :<span className="text-danger">*</span></Label>
                                                <i className="mdi mdi-account ml-3 icons"></i>
                                                <Input name="name" id="fname" type="text" className="form-control pl-5" placeholder="First Name :" required/>
                                            </FormGroup>
                                        </Col>
                                        <Col md="6" >
                                            <FormGroup className="position-relative">
                                                <Label>Last Name :<span className="text-danger">*</span></Label>
                                                <i className="mdi mdi-account ml-3 icons"></i>
                                                <Input name="name" id="lname" type="text" className="form-control pl-5" placeholder="Last Name :" required/>
                                            </FormGroup>
                                        </Col>
                                        <Col md="6">
                                            <FormGroup className="position-relative">
                                                <Label>Email :<span className="text-danger">*</span></Label>
                                                <i className="mdi mdi-email ml-3 icons"></i>
                                                <Input name="email" id="email" type="email" className="form-control pl-5" placeholder="Your email :" required/>
                                            </FormGroup>
                                        </Col>
                                        <Col md="6">
                                            <FormGroup className="position-relative">
                                                <Label>Phone:<span className="text-danger">*</span></Label>
                                                <i className="mdi mdi-phone ml-3 icons"></i>
                                                <Input name="number" id="number" type="tel" className="form-control pl-5" placeholder="Your phone no. :" required/>
                                            </FormGroup>
                                        </Col>
                                        <Col md="12">
                                            <FormGroup className="position-relative">
                                                <Label>Cover Leter :</Label>
                                                <i className="mdi mdi-comment-text-outline ml-3 icons"></i>
                                                <textarea name="comments" id="comments" rows="4" className="form-control pl-5" placeholder="Describe why you're the bes for this job :"></textarea>
                                            </FormGroup>
                                        </Col>
                                        <Col md="12">
                                            <FormGroup className="position-relative">
                                                <Label>Upload Your Cv / Resume :</Label>
                                                <Input type="file" className="form-control-file" id="fileupload"/>
                                            </FormGroup>
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col sm="12">
                                            <input type="submit" id="submit" name="send" className="submitBnt btn btn-primary" value="Apply Now"/>
                                        </Col>
                                    </Row>
                                </Form>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </section>
                <Footer />

            </React.Fragment>
        );
    }
}
export default PageJobApply;
