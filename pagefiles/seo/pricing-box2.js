import React, { Component } from 'react';
import { Col } from 'reactstrap';
import Link from 'next/link';

class PricingBox2 extends Component {
    constructor(props) {
      super(props);
    }

    render() {
        return (
            <React.Fragment>
                {
                    this.props.pricings.map((pricing, key) =>
                            <Col md="4" xs="12" key={key} className={ pricing.id === 1 ? "circle-price-1 " : (pricing.id === 2 ? "circle-price-2 mt-4 pt-2 mt-sm-0 pt-sm-0" : "mt-4 pt-2 mt-sm-0 pt-sm-0 circle-price-3")}>
                                <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay={50 + 250*key} className="circle"></div>
                                <div  data-aos="zoom-in" data-aos-duration="1200" data-aos-delay={50 + 50*key} className={ pricing.isActive ? "pricing-rates starter-plan shadow bg-white pt-5 pb-5 p-4 rounded text-center " : "pricing-rates pt-5 pb-5 p-4 rounded bg-light text-center "}>
                                    {pricing.icon &&
                                      <img className="price-icon mb-3" src={pricing.icon}/>
                                    }
                                    <p className={pricing.isActive ? "title mb-3 h4" : "title mb-3 h4"}>{pricing.title}</p>
                                    <div className="d-flex justify-content-center mb-2">
                                        <span className="price-icon mb-0 ">$</span>
                                        <span className="price h1 mb-0 text-primary ">{pricing.price}</span>
                                    </div>

                                    <div className="price-line mt-3 mb-4"></div>

                                        {
                                            pricing.features.map((feature, key) =>

                                                <table className="package-price-table text-left list-unstyled pl-0">
                                                <thead>
                                                  <tr><th colspan="2">
                                                    {feature.letter&&<div className={"h2 text-center table-letter" + (key%2==0 ? " alt" : "")}>{feature.letter}</div>}
                                                    {feature.title&&<div className={"h5 text-center text-success" + (key%2==0 ? " alt" : "")}>{feature.title}</div>}
                                                  </th></tr>
                                                </thead>
                                                <tbody>
                                              {  feature.points.map((feature, key) =>
                                                <tr  key={key} className="feature-list">
                                                  <td style={{padding:"5px 15px"}}><i className={"mdi " + (feature.sub ? "mdi-check" : "mdi-check-circle") + (feature.extra ? " text-success" : " text-primary") + " h4  mr-1"}></i></td>
                                                  <td style={{padding:"5px 15px"}} className={feature.extra ? " text-success" : " "}>{feature.title}</td>
                                                </tr> ) }
                                                </tbody>
                                                </table>
                                            )
                                        }
                                        <a href="" onClick={this.props.action} className={pricing.isGreen ? "btn btn-success mb-3 d-block d-md-inline-block" : "btn btn-primary mb-3 d-block d-md-inline-block"}>{pricing.buttonText}</a>
                                </div>
                            </Col>
                    )
                }
            </React.Fragment>
        );
    }
}

export default PricingBox2;
