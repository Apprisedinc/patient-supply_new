import React, { Component } from 'react';
import { Col } from "reactstrap";

class Pricing extends Component {
    render() {
        return (
            <React.Fragment>
                    {
                        this.props.pricings.map((pricing, key) =>
                            <Col name="pricing" lg={pricing.lg || "3" } md={pricing.md || "6" } xs={pricing.xs||"12"} key={key} className="mt-4 pt-2">
                            <div className={ pricing.isActive ? "pricing-rates best-plan position-relative overflow-hidden shadow bg-white pt-5 pb-5 p-4 rounded text-center" : "pricing-rates best-plan bg-light pt-5 pb-5 p-4 rounded text-center"}>
                                    <h2 className={pricing.isActive ? "title text-uppercase text-primary mb-4" : "title text-uppercase mb-4"}>{pricing.title}</h2>

                                    <table className="feature text-left list-unstyled pl-0">
                                        {
                                            pricing.features.map((feature, key) =>
                                                <tr  key={key} className="feature-list">
                                                  <td style={{padding:"5px 15px"}}><i className={feature.disabled ? "mdi mdi-close text-danger h5 mr-1" : "mdi mdi-check text-success h5 mr-1"}></i></td>
                                                  <td style={{padding:"5px 15px"}}><b>{feature.title}</b></td>
                                                  <td style={{padding:"5px 15px"}}> {feature.subtitle}</td></tr>
                                            )
                                        }
                                    </table>
                                </div>
                            </Col>
                        )
                    }
            </React.Fragment>

        );
    }
}

export default Pricing;
