import React, { Component } from 'react';
import { Container, Row, Col, Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";
import classnames from 'classnames';

//Import Components
import TabContents from "./tab-content";

//Import Images
import img1 from "../../images/website/wordpress.jpg";
import img2 from "../../images/website/shopify.jpg";
import img3 from "../../images/customer/3.png";

class Types extends Component {
    constructor(props) {
        super(props);
        this.state = {
            activeTab: '1',
        }
        this.toggleTab = this.toggleTab.bind(this);
    }


    toggleTab(tab) {
        if (this.state.activeTab !== tab) {
            this.setState({
              activeTab: tab
            });
          }
    }
    render() {
        return (
            <React.Fragment>
                <Container className="">
                    <Row className="justify-content-center">
                        <Col xs="12" className="text-center">
                            <div className="section-title mb-60">
                                <p className="h4 title mb-4" >Get the Website You Need</p>
                                <p className="text-muted para-desc mb-0 mx-auto" >As a full-stack web development company, <span className="text-primary font-weight-bold">Apprised</span> Marketing a wide range of custom web solutions for small and big businesses in different domains.</p>

                                <Row className="mt-5 pt-1 justify-content-center">
                                    <Col lg="12" md="12" className="text-center">
                                        <Nav className="flex-column flex-sm-row rounded" pills justified>
                                            <NavItem>
                                                <NavLink
                                                    className={classnames({active: this.state.activeTab === '1'},"rounded")}
                                                    onClick={() => { this.toggleTab('1'); }}
                                                >
                                                    <div className="text-center pt-1 pb-1">
                                                        <p className="h4 title font-weight-normal mb-0">Small Business WordPress Sites</p>
                                                    </div>
                                                </NavLink>
                                            </NavItem>

                                            <NavItem>
                                                <NavLink
                                                    className={classnames({active: this.state.activeTab === '2'},"rounded")}
                                                    onClick={() => { this.toggleTab('2'); }}
                                                >
                                                    <div className="text-center pt-1 pb-1">
                                                        <p className="h4 title font-weight-normal mb-0">Small Business eCommerce Websites</p>
                                                    </div>
                                                </NavLink>
                                            </NavItem>

                                            <NavItem>
                                                <NavLink
                                                    className={classnames({active: this.state.activeTab === '3'},"rounded")}
                                                    onClick={() => { this.toggleTab('3'); }}
                                                >
                                                    <div className="text-center pt-1 pb-1">
                                                        <p className="h4 title font-weight-normal mb-0">Custom Business Websites</p>
                                                    </div>
                                                </NavLink>
                                            </NavItem>
                                        </Nav>
                                    </Col>
                                </Row>
                            </div>
                        </Col>
                    </Row>

                    <Row>
                        <Col xs="12">
                            <TabContent activeTab={this.state.activeTab}>
                                <TabPane tabId="1">
                                    {/* tabcontent */}
                                    <TabContents
                                        img={img1}
                                        title ="Small Business WordPress Sites"
                                          desc="With rising competition and an increasing number of businesses going online, having a responsive and robust business website is a must. WordPress is the most popular CMS for websites that offers a flexible and cost-effective solution your small or medium business needs. Our talented team of WordPress developers creates mobile friendly and easily scalable websites that serve your business needs. We also make sure your website not only looks great and performs well, but can also adapt and grow with your business."
                                        readMoreLink="#"
                                        action={this.props.action}
                                    />
                                </TabPane>

                                <TabPane tabId="2">
                                    <Row className="align-items-center">
                                        <Col md={{size:6, order:1}} xs={{order:1}} className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                                            <div className="section-title mr-md-4">
                                                <p className="h4 title mb-4" >Small Business eCommerce Sites</p>
                                                <p className="text-muted" >Your website is the most important component of your marketing strategy. It serves as the hub of all of your online activity. It is where you will make money, or lose money. We design websites that help you generate the most conversions. We do this by delivering an attractive design, responsive theme, and user-friendly website. Shopify Development team at Apprised Marketing develops well crafted, perfectly optimized Shopify websites based on the analysis of your market, competitors, your clients and your business.</p>
                                                <a href="#" onClick={this.props.action} className="btn btn-primary">Get Started <i className="mdi mdi-chevron-right"></i></a>

                                            </div>
                                        </Col>

                                        <Col md={{size:6, order:2}} xs={{order:1}}>
                                            <img src={img2} className="img-fluid mx-auto d-block shadow rounded" alt=""/>
                                        </Col>
                                    </Row>
                                </TabPane>

                                <TabPane tabId="3">
                                    {/* tabcontent */}
                                    <TabContents
                                            img={img3}
                                            title ="Custom Business Websites"
                                            desc="As a full house digital marketing company, we have huge experience of developing custom-build websites web applications for different types of businesses. Whether you need a custom landing page or a robust web app, our team of skilled designers and developers will use cutting edge technology to deliver you a custom website that will meet all your requirements. "
                                            readMoreLink="#"
                                            blogLink="#"
                                    />
                                </TabPane>
                            </TabContent>
                        </Col>
                    </Row>
                </Container>
            </React.Fragment>
        );
    }
}

export default Types;
