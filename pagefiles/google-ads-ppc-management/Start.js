// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Link from 'next/link';

// Import images
import saas1 from '../../images/saas/1.png';
import search from '../../images/google/search-ads.png';
import shopping from '../../images/google/google-shopping-ads.png';
import display from '../../images/google/google-web-ads.png';
import remarketing from '../../images/google/remarketing-retargeting.png';
import merchant from '../../images/google/google-merchant-center-screenshot.png';
import tracking from '../../images/illustrator/Startup_SVG.svg';
import appDevelopmentSVG from '../../images/illustrator/app_development_SVG.svg';

//Import AOS animation
import AOS from 'aos';


//Import Components
import SectionTitleLeft from "../../components/Shared/section-title-left";

class Start extends Component {

    constructor(props) {
        super(props);
        this.state = {
            searchAds : [
                {title : "Target your ads" },
                {title : "Increase brand awareness" },
                {title : "Reconnect with visitors of your website" }
            ],
            shoppingAds : [
                {title : "Better qualified leads" },
                {title : "Easy retail-centric campaign management" },
                {title : "Broader presence" }
            ],
            remarketing : [
                {title : "Maximize the customer's lifetime value" },
                {title : "Increase the conversion rate" },
                {title : "Reduce loss" }
            ],
            features : [
                {title : "Digital marketing solutions for tomorrow" },
                {title : "Create your own skin to match your brand" }
            ],
            features2 : [
                {title : "Digital Marketing Solutions for Tomorrow" },
                {title : "Create your own skin to match your brand" }
            ],
            aos: false
        }

    }
    componentDidMount() {
      if(!this.state.aos)  { AOS.init();
        this.setState({
            aos: true
        });

    }
      AOS.refresh();

    }
    render() {
        return (
            <React.Fragment>
              <section  id="search" className="section">
                  <Container>
                        <Row className="align-items-center">
                            <Col lg={6} md={6}>
                                <img  src={search} className="img-fluid " alt="" />
                            </Col>

                            <Col lg={6} md={6}  className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                                <div  className="section-title ml-lg-5">
                                    <SectionTitleLeft
                                        title="Stand Above your Competitors with Google Search Ads"
                                        desc="With billions of daily searches on Google, you can utilize Google search advertisements to make prospective clients notice your brand, consider your offers, and become engaged."
                                        features={this.state.searchAds}
                                        class = "h4 mr-2"
                                        />
                                        <a href="#" onClick={this.props.action} className="btn btn-primary mr-2">Get a Quote</a>

                                </div>
                            </Col>
                        </Row>
                    </Container>
                    </section>
                    <section  id="shopping" className="section bg-light">
                    <Container className=" ">
                        <Row className="align-items-center">
                            <Col lg={6} md={{size:6, order:1}} xs={{order:2}} className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                                <div  className="section-title mr-lg-5">
                                <SectionTitleLeft
                                    title="Get More Sales with Google Shopping Ads"
                                    desc="Our experts will add your products as featured items in the shopping section of Google. Our PPC methods for E-commerce turn internet searching into online acquiring. With Google Shopping campaigns, you get to the people that matter the most: the ones searching to buy the products you are offering."
                                    features={this.state.shoppingAds}
                                    class = "h4 mr-2"
                                    />
                                    <a href="#" onClick={this.props.action} className="btn btn-primary mr-2">Get a Quote</a>

                                </div>
                            </Col>

                            <Col lg="6" md={{size:6,order:2}} xs={{order:1}}>
                                <img   src={shopping} className="img-fluid shadow rounded" alt="" />
                            </Col>
                        </Row>
                    </Container>
                    </section>
                    <section  id="display" className="section ">
                    <Container className="">
                        <Row className="align-items-center">
                            <Col lg={6} md={6}>
                                <img   src={display} className="img-fluid " alt="" />
                            </Col>

                            <Col lg={6} md={6}  className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                                <div   className="section-title ml-lg-5">
                                    <SectionTitleLeft
                                        title=" Grow your business with targeted web Google Display Ads"
                                        desc="We'll establish & manage your Google Display advertising campaign so they target the best target market & websites on the web to get you the best results. We cover a broad spectrum for you from continuously making impressive advertisements to maximizing your campaigns & targeting to produce the highest possible return on investment."
                                        features={this.state.features}
                                        class = "h4 mr-2"
                                        />
                                        <a href="#" onClick={this.props.action} className="btn btn-primary mr-2">Get a Quote</a>

                                </div>
                            </Col>
                        </Row>
                    </Container>
                    </section>
                    <section className="section bg-light">

                    <Container className="">
                        <Row className="align-items-center">
                            <Col lg={7} md={{size:6, order:1}} xs={{order:2}} className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                                <div className="section-title mr-lg-5">
                                <SectionTitleLeft
                                    title="Google Merchant Center Support"
                                    desc="An effective Google Shopping project starts with a merchant center account and a well maintained products feed. Our Interior Information Feed Group stays ahead of the curve on Merchant Center changes to help you with fixing problems. Let us assist you in analyzing these errors to guarantee your products are active and prepared to start advertising/marketing."
                                    features = {[]}
                                    class = "h4 mr-2"
                                    />
                                    <a href="#" onClick={this.props.action} className="btn btn-primary mr-2">Get a Quote</a>

                                </div>
                            </Col>

                            <Col lg="5" md={{size:6,order:2}} xs={{order:1}}>
                                <img src={merchant}  className="img-fluid " alt="" />
                            </Col>
                        </Row>
                    </Container>
                    </section>
                    <section className="section ">
                    <Container className="">
                        <Row className="align-items-center">
                            <Col lg={6} md={6}>
                                <img   src={remarketing} className="img-fluid " alt="" />
                            </Col>

                            <Col lg={6} md={6}  className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                                <div   className="section-title ml-lg-5">
                                    <SectionTitleLeft
                                        title="Remarketing Ads"
                                        desc="Remarketing is a crucial piece of your PPC technique for E-commerce or lead generation and will certainly help you take advantage of your ad budget. Remarketing works by leaving a cookie on the web browser of any individual that has visited your website. Our Google Ads team utilizes that cookie to show them digital ads developed specifically for your organization as they visit various sites on the web. This will help “close the gap” and get them back to your website."
                                        features={this.state.remarketing}
                                        class = "h4 mr-2"
                                        />
                                        <a href="#" onClick={this.props.action} className="btn btn-primary mr-2">Get a Quote</a>

                                </div>
                            </Col>
                        </Row>
                    </Container>
                    </section>
                    <section className="section bg-light">
                    <Container className="">
                        <Row className="align-items-center">
                            <Col lg={8} md={{size:6, order:1}} xs={{order:2}} className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                                <div className="section-title mr-lg-5">
                                <SectionTitleLeft
                                    title="You Keep Ownership of Your Account"
                                    desc="Among the advantages that makes Apprised a leading PPC agency, what also separates us from other firms is the fact that we will never keep your Google Ads (previously referred to as AdWords) Account from you. Whether you involve us with an existing Google Ads Account or we produce a new one for you, if you decide to leave us, you will take all of your work with you."
                                    features={[]}
                                    class = "h4 mr-2"
                                    />
                                    <a href="#" onClick={this.props.action} className="btn btn-primary mr-2">Get a Quote</a>

                                </div>
                            </Col>

                            <Col lg="4" md={{size:6,order:2}} xs={{order:1}}>
                                <img   className="img-fluid " src={appDevelopmentSVG} alt="" />
                            </Col>
                        </Row>
                    </Container>
                    </section>
                    <section className="section ">
                    <Container className="">
                        <Row className="align-items-center">
                            <Col lg={4} md={6}>
                                <img   src={tracking} className="img-fluid " alt="" />
                            </Col>

                            <Col lg={8} md={6}  className="mt-4 mt-sm-0 pt-2 pt-sm-0">
                                <div   className="section-title ml-lg-5">
                                    <SectionTitleLeft
                                        title="Tracking Code Installation"
                                        desc="It is within both of our best interests to create effective Google Ads and Analytics Conversion Tracking on your website. So, we’ll do it free of charge! You will be able to see which keywords and ad campaigns have better conversions. We will also better optimize your account, making you a much happier client!"
                                        features={[]}
                                        class = "h4 mr-2"
                                        />
                                        <a href="#" onClick={this.props.action} className="btn btn-primary mr-2">Get a Quote</a>

                                </div>
                            </Col>
                        </Row>
                    </Container>
                    </section>
            </React.Fragment>
        );
    }
}

export default Start;
