import React, { Component } from 'react';
import Link from 'next/link'
import { withRouter } from 'next/router'
import { Container } from "reactstrap";
import logo from '../../images/new-homepage/logo.png';
import logoMobile from '../../images/logo-mobile.png';
import Modal from "../../pagefiles/homepage/modal";

class Topbar extends Component {
    static getInitialProps({ pathname }) {
        return { pathname }
    }
    constructor(props) {
        super(props);
        this.togglemodal.bind(this);
        this.state = {
            modal: false,
            isOpen: false,
            navLinks: [
                { id: 1, title: "Home", link: "/" },
                {
                    id: 2, title: "Services", link: "", isOpenSubMenu: false,
                    child: [
                        { title: "Websites", link: "/conversion-driven-website" },
                        { title: "SEO", link: "/search-engine-optimization" },
                        { title: "Pay Per Click", link: "/google-ads-ppc-management" },
                        { title: "Social Media", link: "/social-media-management" },
                        { title: "Content Creation", link: "/content-creation" },
                    ],
                },
                { id: 3, title: "Case-Studies", link: "/portfolio" },
                { id: 4, title: "Assessment", link: "/marketing-assessment" },
                { id: 5, title: "Contact", link: "/contact" },

            ]
        };
        this.toggleLine = this.toggleLine.bind(this);
        this.openBlock.bind(this);
        this.callNumber.bind(this);
        this.openNestedBlock.bind(this);
    }

    toggleLine() {
        this.setState(prevState => ({ isOpen: !prevState.isOpen }));
    }

    togglemodal = () => {
        this.setState(prevState => ({
            modal: !prevState.modal
        }));
    }

    // Make sure to remove the DOM listener when the component is unmounted.
    componentWillUnmount() {
        window.removeEventListener("scroll", this.scrollNavigation, true);
    }

    scrollNavigation = () => {
        var doc = document.documentElement;
        var top = (window.pageYOffset || doc.scrollTop) - (doc.clientTop || 0);
        if (top > 80) {
            document.getElementById('topnav').classList.add('nav-sticky');
        }
        else {
            document.getElementById('topnav').classList.remove('nav-sticky');
        }
    }

    componentDidMount() {
        var matchingMenuItem = null;
        var ul = document.getElementById("top-menu");
        var items = ul.getElementsByTagName("a");
        for (var i = 0; i < items.length; ++i) {
            if (this.props.pathname === items[i].pathname) {
                matchingMenuItem = items[i];
                break;
            }
        }
        if (matchingMenuItem) {
            this.activateParentDropdown(matchingMenuItem);
        }
        if(this.props.transparent) {
            window.addEventListener("scroll", this.scrollNavigation, true);
        }

    }

    activateParentDropdown = (item) => {
        const parent = item.parentElement;
        if (parent) {
            parent.classList.add('active'); // li
            const parent1 = parent.parentElement;
            parent1.classList.add('active'); // li
            if (parent1) {
                const parent2 = parent1.parentElement;
                parent2.classList.add('active'); // li
                if (parent2) {
                    const parent3 = parent2.parentElement;
                    parent3.classList.add('active'); // li
                    if (parent3) {
                        const parent4 = parent3.parentElement;
                        parent4.classList.add('active'); // li
                    }
                }
            }
        }
    }

    openBlock = (level2_id) => {
        //match level 2 id with current clicked id and if id is correct then update status and open level 2 submenu
        this.setState({
            navLinks: this.state.navLinks.map(navLink => (navLink.id === level2_id ? { ...navLink, isOpenSubMenu: !navLink.isOpenSubMenu } : navLink))
        });
    }
    callNumber() {
        window.location.href = "tel:7168170346";
    }


    openNestedBlock = (level2_id, level3_id) => {
        var tmpLinks = this.state.navLinks;
        tmpLinks.map((tmpLink) =>
            //Match level 2 id
            tmpLink.id === level2_id ?
                tmpLink.child.map((tmpchild) =>
                    //if level1 id is matched then match level 3 id
                    tmpchild.id === level3_id ?
                        //if id is matched then update status(level 3 sub menu will be open)
                        tmpchild.isOpenNestedSubMenu = !tmpchild.isOpenNestedSubMenu
                        :
                        tmpchild.isOpenNestedSubMenu = false
                )
                :
                false

        )
        this.setState({ navLinks: tmpLinks });
    }

    render() {
        return (
            <React.Fragment>
                <header id="topnav" className={ `defaultscroll light-navbar sticky ${!this.props.transparent && " nav-sticky"}`}>
                    <Container>
                        <div>
                            <Link href="/">
                                <a className="logo" >
                                    <img src={logo} className="logo-img" />
                                </a>
                            </Link>
                        </div>
                        <div className="buy-button">
                            <a href="tel:7168170346" id="callButton" className="btn btn-outline-light mx-2">Call us</a>
                            <a href="#" id="buyButton" onClick={this.togglemodal} className="btn btn-primary">Get a Quote</a>
                        </div>
                        <div className="menu-extras">
                            <div className="menu-item">
                                <a href="#" onClick={this.toggleLine} className={this.state.isOpen ? "navbar-toggle open" : "navbar-toggle"} >
                                    <div className="lines">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </a>
                            </div>
                        </div>
                        <a href="tel:7168170346" className="call-mobile text-primary" ><i className="mdi mdi-phone "></i></a>
                        {/*  <div className="call-mobile text-secondary mr-2" onClick={this.callNumber} ><i class="mdi mdi-lock "></i></div> */}

                        <div id="navigation" style={{ display: this.state.isOpen ? "block" : "none" }}>
                            <ul className="navigation-menu" id="top-menu">
                                {
                                    this.state.navLinks.map((navLink, key) =>
                                        navLink.child || navLink.child2 ?
                                            <li className="has-submenu" key={key}>
                                                {/* child item(menu Item) - Level 1 */}
                                                {navLink.link ? (
                                                    <Link href={navLink.link}><a>{navLink.title}</a></Link>
                                                ) : (
                                                    <a href="#" onClick={(event) => { event.preventDefault(); this.openBlock(navLink.id) }}>{navLink.title}</a>
                                                )}
                                                <span className="menu-arrow"></span>
                                                {
                                                    navLink.isMegaMenu ?
                                                        // if menu is mega menu(2 columns grid)
                                                        <ul className={navLink.isOpenSubMenu ? "submenu megamenu open" : "submenu megamenu"}  >
                                                            <li>
                                                                <ul>
                                                                    {
                                                                        navLink.child.map((item, childKey) =>
                                                                            <li key={childKey}>
                                                                                <Link href={item.link}>{item.title}{item.isNew ? <span className="badge badge-danger rounded ml-2">v2.0</span> : null}</Link>
                                                                            </li>
                                                                        )
                                                                    }
                                                                </ul>
                                                            </li>
                                                            <li>
                                                                <ul>
                                                                    {
                                                                        navLink.child2.map((item, childKey) =>
                                                                            <li key={childKey}>
                                                                                <Link href={item.link}>{item.title}{item.isOnePage ? <span className="badge badge-warning rounded ml-2">Onepage</span> : null}</Link>
                                                                            </li>
                                                                        )
                                                                    }
                                                                </ul>
                                                            </li>
                                                        </ul>
                                                        :
                                                        // if menu is not mega menu(1grid)
                                                        <ul className={navLink.isOpenSubMenu ? "submenu open" : "submenu"}  >
                                                            {
                                                                navLink.child.map((childArray, childKey) =>
                                                                    childArray.nestedChild ?
                                                                        // sub menu item - Level 2
                                                                        <li className="has-submenu" key={childKey}>
                                                                            {childArray.link ? (
                                                                                <Link href={childArray.link}><a onClick={(event) => { this.openNestedBlock(navLink.id, childArray.id) }}> {childArray.title}{" "}{childArray.isAdded ? <span className="badge badge-primary rounded">Added</span> : null}</a></Link>
                                                                            ) : (
                                                                                <a href="#" onClick={(event) => { event.preventDefault(); this.openNestedBlock(navLink.id, childArray.id) }}> {childArray.title}{" "}{childArray.isAdded ? <span className="badge badge-primary rounded">Added</span> : null}</a>
                                                                            )}
                                                                            <span className="submenu-arrow"></span>
                                                                            <ul className={childArray.isOpenNestedSubMenu ? "submenu open" : "submenu"}>
                                                                                {
                                                                                    childArray.nestedChild.map((nestedChildArray, nestedKey) =>
                                                                                        // nested sub menu item - Level 3
                                                                                        <li key={nestedKey}><Link href={nestedChildArray.link}>{nestedChildArray.title}{" "}{nestedChildArray.isAdded ? <span className="badge badge-primary rounded">Added</span> : null}</Link></li>
                                                                                    )
                                                                                }
                                                                            </ul>
                                                                        </li>
                                                                        :
                                                                        <li key={childKey}><Link href={childArray.link}>{childArray.title}</Link></li>
                                                                )
                                                            }
                                                        </ul>
                                                }

                                            </li>
                                            :
                                            <li key={key}><Link href={navLink.link}>{navLink.title}</Link></li>
                                    )
                                }
                            </ul>
                            <div className="buy-menu-btn d-none">
                                <a href="#" onClick={this.togglemodal} className="btn btn-primary mr-2">Get a Quote</a>
                                <a href="tel:7168170346" id="callButton" className="btn btn-outline-light">Call us</a>
                            </div>
                        </div>
                    </Container>
                </header>
                <Modal modal={this.state.modal} action={this.togglemodal} />
            </React.Fragment>
        );
    }
}

export default withRouter(Topbar);
