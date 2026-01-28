// React Basic and Bootstrap
import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col, FormGroup, Label } from 'reactstrap';

import StarRatings from 'react-star-ratings';

//Import components
import PageBreadcrumb from "../../components/Shared/page-breadcrumb";

//Import Images
import full from "../../images/job/full.jpg";
import circleci from "../../images/job/Circleci.svg";
import Codepen from "../../images/job/Codepen.svg";
import Discord from "../../images/job/Discord.svg";
import Eslint from "../../images/job/Eslint.svg";
import Gitlab from "../../images/job/Gitlab.svg";
import Gradle from "../../images/job/Gradle.svg";
import Mg from "../../images/job/Mg.svg";
import Sketch from "../../images/job/Sketch.svg";
import Twilio from "../../images/job/Twilio.svg";
import Udemy from "../../images/job/Udemy.svg";
import Webhooks from "../../images/job/Webhooks.svg";

import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'


class PageJob extends Component {

    constructor(props) {
        super(props);
        this.state = {
            pathItems: [
                //id must required
                { id: 1, name: "Home", link: "/" },
                { id: 2, name: "Careers", link: "/career" },
            ],
            jobs: [
                { id: 4, image: full, title: "Graphic Designer", time: "Remote", rating: 3, Experience: "3+ Years", workingHrs: "8hr", field: "Information strategy" },
                { id: 5, image: full, title: "PHP Developer", time: "Remote", rating: 4, Experience: "2+ Years", workingHrs: "8hr", field: "Information strategy" },
                { id: 6, image: full, title: "Sales Manager", time: "Part Time", rating: 5, Experience: "1 Year", workingHrs: "8hr", field: "Information strategy" },
            ]
        }
    }


    render() {

        return (
            <React.Fragment>
                {/* breadcrumb */}
                <Head>
                    <title>Careers - Apprised Marketing</title>
                    <link rel='icon' href='/favicon.ico' />
                </Head>

                <Nav />


                <PageBreadcrumb
                    title="Careers"
                    pathItems={this.state.pathItems}
                />
                <div className="position-relative">
                    <div className="shape overflow-hidden text-white">
                        <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
                        </svg>
                    </div>
                </div>

                <section className="section">
                    <Container>
                        <Row>
                            <Col xs="12">
                                <div className="border-bottom">
                                    <Row>
                                        <Col lg="9" md="8">
                                            <div className="section-title">
                                                <h4 className="title mb-2">All Jobs</h4>
                                                <p className="text-muted mb-0">Join the growing team of Apprised</p>
                                            </div>
                                        </Col>
                                    </Row>
                                </div>
                            </Col>
                        </Row>

                        <Row>
                            {
                                this.state.jobs.map((job, key) =>
                                    <Col key={key} lg="4" md="6" xs="12" className="mt-4 pt-2">
                                        <div className="job-box rounded shadow position-relative overflow-hidden">
                                            <div className="border-bottom">
                                                <div className="position-relative">
                                                    <img src={full} className="img-fluid" alt="" />
                                                    <div className="job-overlay bg-white"></div>
                                                </div>
                                                <h5 className="mb-0 position"><Link href="/career/apply"><a className="text-dark">{job.title}</a></Link>
                                                    <ul className="list-unstyled h6 mb-0 text-warning">
                                                        <StarRatings
                                                            rating={job.rating}
                                                            starRatedColor="#F17425"
                                                            numberOfStars={5}
                                                            name='rating'
                                                            starDimension="15px"
                                                            sstarSpacing="2px"
                                                        />
                                                    </ul>
                                                </h5>
                                                <ul className="list-unstyled head mb-0">
                                                    {
                                                        job.time === "Full Time" ? <li className={"badge badge-success badge-pill"}>{job.time}</li>
                                                            : job.time === "Part Time" ? <li className={"badge badge-warning badge-pill"}>{job.time}</li> : <li className={"badge badge-danger badge-pill"}>{job.time}</li>
                                                    }
                                                </ul>
                                            </div>

                                            <div className="content position-relative p-4">
                                                <ul className="job-facts list-unstyled">
                                                    <li className="list-inline-item text-muted"><i className="mdi mdi-check text-success mr-1"></i> {job.Experience} Expirence</li>
                                                    <li className="list-inline-item text-muted"><i className="mdi mdi-check text-success mr-1"></i> Working Hours - {job.workingHrs}</li>
                                                    <li className="list-inline-item text-muted"><i className="mdi mdi-check text-success mr-1"></i> {job.field}</li>
                                                </ul>
                                                <Link href="/career/apply"><a className="btn btn-outline-primary btn-block">Apply Now</a></Link>
                                            </div>
                                        </div>
                                    </Col>
                                )
                            }
                        </Row>
                    </Container>
                </section>
                <Footer />
            </React.Fragment>
        );
    }
}
export default PageJob;
