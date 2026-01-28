import React, { Component } from 'react';
import { Container } from "reactstrap";

//Import Images
import pen from "../../images/icon/pen.svg";
import video from "../../images/icon/video.svg";
import intellectual from "../../images/icon/intellectual.svg";
import user from "../../images/icon/user.svg";
import calendar from "../../images/icon/calendar.svg";
import sandClock from "../../images/icon/sand-clock.svg";

//Import Components
import SectionTitle from "../../components/Shared/section-title";
import Feature from "../../components/Shared/Feature";

class Features extends Component {
    state = {
        features : [
            { id : 1, imgUrl : pen, title : "On-Site SEO", description : "On-site SEO (also called on-page SEO) is the method of optimizing elements on a site in order to rank higher and gain more appropriate traffic from search engines. On-site SEO refers to optimizing both the web content as well as HTML code of a page.", h3:true },
            { id : 2, imgUrl : video, title : "Off-site SEO", description : "Off-site SEO (also called off-page SEO) refers to actions taken beyond your web site to affect your rankings within online search engine result pages (SERPs).", h3:true },
            { id : 3, imgUrl : intellectual, title : "Backlinking", description : "Building backlinks is at the heart of off-page SEO. Search engines use backlinks as indications of the linked-to content's quality, so a site with many high value backlinks will usually rank better than an otherwise equal site with fewer backlinks.", h3:true },
            { id : 4, imgUrl : user, title : "Proprietary AI-powered SEO software", description : "We use proprietary AI-powered SEO software to do everything you need for SEO. Our software helps handle your strategy, find links, index your links, help you optimize your content and code, monitor and predict your traffic, watch your site for errors and more." },
            { id : 5, imgUrl : calendar, title : "Advanced Keyword Research", description : "Keyword research is the process of discovering words and phrases that people use in search engines with the ultimate goal of optimizing content around those terms and ranking for those terms in search engines. We use Advanced Keyword Research techniques to get you the best results." },
            { id : 6, imgUrl : sandClock, title : "CRM for Analytics", description : "Customer Relationship Management, or CRM, is a powerful way of nurturing leads, retaining customers, and building a strong relationship between a brand and its users." },
        ]
    }



    render() {
        return (
            <React.Fragment>
            <section className="section " id="service">
            <Container>
                {/* section title */}
                <SectionTitle title="We Provide a Full Range of SEO Services" desc="Our experienced team of professionals will provide you with a customized SEO campaign and assist you during the whole process." />

                {/* feature box */}
                <Feature featureArray={this.state.features}/>
            </Container>
            </section>
            <div className="position-relative">
                <div className="shape overflow-hidden text-light">
                    <svg viewBox="0 0 2880 250" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M720 125L2160 0H2880V250H0V125H720Z" fill="currentColor"></path>
                    </svg>
                </div>
            </div>
            </React.Fragment>
        );
    }
}

export default Features;
