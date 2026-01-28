import React, { Component } from 'react';
import Link from 'next/link';
import { Container } from "reactstrap";
import ScrollspyNav from "./scrollSpy";
import Modal from './modal';
import logo from '../../images/logo.png';

class NavbarPage extends Component {
    constructor(props){
        super(props);
        this.state = {
            navItems : [
                { id: 1 , idnm : "home", navheading: "Home" },
                { id: 2 , idnm : "about", navheading: "About" },
                { id: 4 , idnm : "work", navheading: "Our Work" },
                { id: 3 , idnm : "reviews", navheading: "Reviews" },
                { id: 5 , idnm : "pricing", navheading: "Pricing" },
                { id: 6 , idnm : "contact", navheading: "Contact" },
                ],
                isOpen : false,
                modal : false,

        };
        this.toggleLine = this.toggleLine.bind(this);
        this.togglemodal.bind(this);
    }

    togglemodal = () => {
        this.setState(prevState => ({
            modal: !prevState.modal
        }));
    }


    toggleLine() {
        this.setState(prevState => ({  isOpen: !prevState.isOpen }));
    }

    render() {
        //Store all Navigationbar Id into TargetID variable(Used for Scrollspy)
        let targetId = this.state.navItems.map((item) => {
            return(
                item.idnm
            )
        });
        return (
            <React.Fragment>
                    <header id="topnav" className="defaultscroll sticky bg-white">
                            <Container>
                            <div>

                              <Link href="/"><a className="logo"><img src={logo} className="logo-img" /></a></Link>
                            </div>
                            <div className="buy-button">
                                <a href="#" onClick={this.togglemodal} className="btn btn-primary">Start Free Trial</a>
                            </div>
                            <div className="menu-extras">
                                        <div className="menu-item">
                                            <a href="#" onClick={ this.toggleLine } className={this.state.isOpen ? "navbar-toggle open" : "navbar-toggle" } >
                                                <div className="lines">
                                                    <span></span>
                                                    <span></span>
                                                    <span></span>
                                                </div>
                                            </a>
                                        </div>
                            </div>
                                    <ScrollspyNav
                                        scrollTargetIds={targetId}
                                        scrollDuration="800"
                                        headerBackground="false"
                                        activeNavClass="active"
                                    >
                                    <div id="navigation" style={{ display : this.state.isOpen ? "block" : "none" }}>
                                        <ul className="navigation-menu">
                                            {this.state.navItems.map((item, key) => (
                                                <li key={key} className="has-submenu">
                                                    <a href={"#" + item.idnm} > {item.navheading}</a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    </ScrollspyNav>
                            </Container>
                        </header>
                        <Modal modal={this.state.modal} action={this.togglemodal} />
            </React.Fragment>
        );
    }
}

export default NavbarPage;
