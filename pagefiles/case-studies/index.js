// React Basic and Bootstrap
import React, { Component } from 'react';

// Import Generic components
import Work from './Work';
import Process from './section';
import ContactForm from '../homepage/ContactForm';
import Head from 'next/head'
import Nav from '../../components/Layout/Topbar'
import Footer from '../../components/Layout/Footer'

import AOS from 'aos';

class Index extends Component {
    constructor(props) {
        super(props);
        this.state = {
            modal: false,
            aos: false,
        }
    }

    componentDidMount() {
        document.body.classList = "";

        if (!this.state.aos) {
            AOS.init();
            this.setState({
                aos: true
            });

        }
        AOS.refresh();

    }


    render() {

        return (
            <React.Fragment>
                <Head>
                    <title>Case Studies - Apprised Marketing</title>
                    <link rel='icon' href='/favicon.ico' />
                </Head>

                <Nav />
                {/* Work  */}
                <Process />
                {/* Work  */}
                <Work cases={this.props.cases} />
                <div className="position-relative">
                    <div className=" shape text-light">
                        <svg xmlns="http://www.w3.org/2000/svg" width="2100" height="73" viewBox="0 0 2100 73" fill="none">
                            <path d="M0.5 0.5C982 162 2099.5 0.5 2099.5 0.5H0.5Z" fill="white" />
                        </svg>
                    </div>
                </div>

                <ContactForm />
                <Footer />
            </React.Fragment>
        );
    }
}

export default Index;
