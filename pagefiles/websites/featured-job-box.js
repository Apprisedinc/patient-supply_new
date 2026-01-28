import React, { Component } from 'react';
import { Col } from "reactstrap";

class FeaturedJobBox extends Component {
    render() {
        return (
            <React.Fragment>
                {
                    this.props.jobs.map((job, key) =>
                    <Col lg="4" md="6" xs="12" key={key} className="mt-4 pt-2">
                        <div className="text-dark">
                            <div className="key-feature d-flex p-3 bg-white rounded shadow">
                                <div className="icons text-center rounded-pill mr-3 ">
                                    <img src={job.image} className="avatar avatar-ex-sm" alt=""/>
                                </div>
                                <div className="content">
                                    <p className="h4 title mb-0">{job.title}</p>
                                </div>
                            </div>
                        </div>
                    </Col>
                    )
                }

            </React.Fragment>
        );
    }
}

export default FeaturedJobBox;
