// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container } from 'reactstrap';

//Import Components
import SectionTitle from "../../components/Shared/section-title";
import FeatureMore from "../../components/Shared/FeatureMore";

// Import images;
import pen from '../../images/icon/marketing.svg';
import video from '../../images/icon/computer.svg';
import intellectual from '../../images/icon/intellectual.svg';
import user from '../../images/icon/chat.svg';
import calendar from '../../images/icon/calendar.svg';
import sandClock from '../../images/icon/online-payment.svg';

class Features extends Component {




    constructor(props) {
        super(props);
        this.state = {
            features : [
                { id : 1, imgUrl : video, title : "Website Development", description : "We develop custom built websites that engage with your customers on all platforms.", link: "/websites", h3: true },
                { id : 2, imgUrl : user, title : "Search Engine Optimization", description : "Facts: 97% of consumers google for answers and services and 75% click the top 5 results.", link:"/search-engine-optimization", h3: true },
                { id : 3, imgUrl : pen, title : "Google PPC Ads Management", description : "PPC advertising (Google Ads, Bing Ads, etc.) is the most profitable and popular form of online advertising.", link:"/google-ads-ppc-management", h3: true },
                { id : 4, imgUrl : sandClock, title : "Social Media", description : "We build conversations with your customers so that when they are in the market, they think of you.", link: "/social-media-management", h3: true },
                { id : 5, imgUrl : intellectual, title : "Content Creation", description : "We manage your social media posts so you can manage your business. Starting at $197, 7 days a week.", link: "/content-creation", buttonColor: "btn-success", buttonText:"Free Trial", h3: true },
                { id : 6, imgUrl : calendar, title : "Reputation Management", description : "We all know Google reviews are important but aren't easy to get.  We streamline the review generation process with our in house software.", link: "#", buttonText:"Get a Quote", action: this.props.action  },
            ]
        }
    }

    render() {
        return (
            <React.Fragment>
                <section className="section" id="services">
                    <Container>
                        {/* section title */}
                        <SectionTitle  title="We Guarantee Leads or Your Money Back." desc={"If we couldn't do it, we wouldn't advertise it."} />

                        {/* feature box */}
                        <FeatureMore featureArray={this.state.features}/>
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Features;
