import React, { Component } from 'react';
import { Container, Row, Col } from "reactstrap";

//Import Components
import SectionTitle from "../../components/Shared/section-title";
import FeaturedJobBox from "./featured-job-box";

//Import images
import img1 from "../../images/website/html-5.svg";
import img2 from "../../images/website/css-3.svg";
import img3 from "../../images/website/javascript.svg";
import img4 from "../../images/website/php.svg";
import img5 from "../../images/website/react.svg";
import img6 from "../../images/website/laravel.svg";
import img7 from "../../images/website/angular-icon.svg";
import img8 from "../../images/website/wordpress.svg";
import img9 from "../../images/website/shopify.svg";
import img10 from "../../images/website/magento.svg";
import img11 from "../../images/website/nodejs-icon.svg";
import img12 from "../../images/website/codeigniter.svg";
import img13 from "../../images/website/bootstrap.svg";
import img14 from "../../images/website/jquery.svg";
import img15 from "../../images/website/mysql.svg";
import img16  from "../../images/website/mongodb.svg";


class FeaturedJobs extends Component {
    state = {
        jobs : [
            { id : 1, image : img1, title : "HTML 5" },
            { id : 2, image : img2, title : "CSS 3" },
            { id : 3, image : img3, title : "JavaScript" },
            { id : 5, image : img5, title : "React"},
            { id : 11, image : img11, title : "Node.JS" },
            { id : 4, image : img4, title : "PHP" },
            { id : 6, image : img6, title : "Laravel" },
            { id : 7, image : img7, title : "Angular" },
            { id : 8, image : img8, title : "WordPress"},
            { id : 9, image : img9, title : "Shopify"},
            { id : 10, image : img10, title : "Magento"},
            { id : 12, image : img12, title : "CodeIgniter" },
            { id : 12, image : img14, title : "jQuery" },
            { id : 12, image : img15, title : "MySQL" },
            { id : 12, image : img16, title : "MongoDB"},
        ]
    }
    render() {
        return (
            <React.Fragment>
            <section className="section">
                    <Container className="technologies">
                        {/* section title */}
                        <SectionTitle title="Technologies we use" desc="No web development project is too complex for our developers. Our professional team experience working with a wide range of modern web technologies including:" />

                        <Row>
                            {/* Featured Job Box */}
                            <FeaturedJobBox jobs={this.state.jobs} />
                        </Row>
                    </Container>
                    </section>
            </React.Fragment>
        );
    }
}

export default FeaturedJobs;
