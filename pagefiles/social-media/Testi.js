// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row } from 'reactstrap';

//Import Components
import SectionTitle from "../../components/Shared/section-title";
import ReviewsSlider from "../../components/Shared/reviews-slider";

//Import Images
import client1 from "../../images/client/gabriellekistner.jpg";
import client2 from "../../images/client/mattgrazia.jpg";
import client3 from "../../images/client/taylorschiappa.jpg";

// Blog Images
import blog1 from '../../images/blog/01.jpg';
import blog2 from '../../images/blog/02.jpg';
import blog3 from '../../images/blog/03.jpg';

class Testi extends Component {
    constructor(props) {
        super(props);
        this.state = {
            reviews : [
              { id : 1, img : client1, name : "Gabrielle Kistner" , post : "Kistner Concrete", rating : 5, desc : "Working with Appraised Marketing has really helped our websites overall appearance and functionality. Hudson and his team took the time to learn about our business and what we wanted out of a new website. With over 200 products on our new website they were able to develop a user friendly layout to help our customers find exactly what they are looking for." },
              { id : 2, img : client2, name : "Matt Grazia" , post : "AMG Party Rentals", rating : 5, desc : "Hudson was awesome to work with. He responds quickly and does outstanding work. He goes above and beyond to give you the tools you need to help your business succeed. I would recommend him to anyone." },
              { id : 3, img : client3, name : "Taylor Schiappa" , post : "Buffalo Bead Bar", rating : 5, desc : "I am so happy with my site www.buffalobeadbar.com by Hudson Weil! He was so great with communicating with me through the whole process to bring my vision to life. Not only did he add digital value but his creative input was wonderful. I highly recommend him and his company. He will assist in so many ways to bring value to your business from the start to the finish of the project!" },
            ],
        }
    }

    componentDidMount(){
        var sectionTitles=document.getElementsByName("maintitle");
        sectionTitles[1].classList.remove("mb-4");
        sectionTitles[1].classList.remove("pb-2");
        sectionTitles[1].classList.add("mb-60");
    }

    render() {
        return (
            <React.Fragment>
                <section id="reviews" className="section ">
                    <Container>
                        {/* section title */}
                        <SectionTitle title="Client Reviews" desc="Apprised marketing helps businesses reach their target audiences. Hear directly from our clients how we have helped them grow their businesses on social media." />

                        {/* clients slider */}
                        <ReviewsSlider reviews={this.state.reviews}/>
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Testi;
