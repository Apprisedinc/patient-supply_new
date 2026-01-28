// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container } from 'reactstrap';

//Import Components
import Feature from "../../components/Shared/Feature";

// Import images
import stairs from '../../images/icon/stairs.svg';
import code from '../../images/icon/intellectual.svg';
import device from '../../images/icon/marketing.svg';

class Features extends Component {

    constructor(props) {
        super(props);
        this.state = {
            features : [
                { id : 1, imgUrl : stairs, title : "Improve visibility and awareness", description : "Build online brand awareness and trust with posts that are designed to generate engagement and social shares." },
                { id : 2, imgUrl : device, title : "Gain new, relevant followers", description : "Reach more potential customers and keep the existing ones engaged with consistent posting." },
                { id : 3, imgUrl : code, title : "Build loyalty and advocacy", description : "Turn your followers into customers with high quality posts that are relevant to your business goals and objectives." },
            ],
        }
    }

    componentDidMount(){
        var featureboxes = document.getElementsByName("featurebox");
        for(var i=0; i<featureboxes.length; i++) {
            if(i!==0){
                featureboxes[i].classList.add("mt-5");
                featureboxes[i].classList.add("mt-sm-0");
            }
        }
    }

    render() {
        return (
            <React.Fragment>
                <section className="section pt-0">
                    <Container>
                        {/* feature box */}
                        <Feature featureArray={this.state.features} isCenter={true} />
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Features;
