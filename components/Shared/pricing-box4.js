import React, { Component } from 'react';
import Link from 'next/link';
import { Col } from "reactstrap";

class Pricing extends Component {
    constructor(props) {
      super(props);
    }
    render() {
        return (
            <React.Fragment>
                    {
                        this.props.pricings.map((pricing, key) =>
                            <Col name="pricing" lg={pricing.lg || "3" } md={pricing.md || "6" } xs={pricing.xs||"12"} key={key} className="mt-4 pt-2">
                            <div className={ pricing.isActive ? "pricing-rates best-plan position-relative overflow-hidden shadow bg-white pt-5 pb-5 p-4 rounded text-center" : "pricing-rates best-plan bg-light pt-5 pb-5 p-4 rounded text-center"}>
                                    <p className={pricing.isActive ? "h2 title text-uppercase text-primary mb-4" : "h2 title text-uppercase mb-4"}>{pricing.title}</p>
                                    <div className="d-flex mb-4 text-center" style={{justifyContent: "center"}} name="pricingsection">
                                        <span className="h4 mb-0 mt-2">{pricing.isCustom?"":"$"}</span>
                                        <span className="price h1 mb-0">{pricing.price}</span>
                                        <span className="h4 align-self-end mb-1">{pricing.isCustom?"":"/"}{pricing.duration}</span>
                                    </div>
                                    <table className="feature text-left list-unstyled pl-0">
                                        <tbody>
                                        {
                                            pricing.features.map((feature, key) =>
                                                <tr  key={key} className="feature-list">
                                                  <td style={{padding:"5px 15px"}}><i className={feature.disabled ? "mdi mdi-close text-danger h5 mr-1" : "mdi mdi-check text-success h5 mr-1"}></i></td>
                                                  <td style={{padding:"5px 15px"}}><b>{feature.title}</b></td>
                                                  <td style={{padding:"5px 15px"}}> {feature.subtitle}</td></tr>
                                            )
                                        }
                                        </tbody>
                                    </table>
                                    <a href={pricing.buttonLink || ""} onClick={this.props.action} className="btn btn-primary mt-4">{pricing.buttonText}</a>
                                </div>
                            </Col>
                        )
                    }
            </React.Fragment>

        );
    }
}

export default Pricing;
