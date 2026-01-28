import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Collapse, Navbar, NavbarToggler, NavbarBrand, Nav, NavItem, NavLink,UncontrolledDropdown, Dropdown, NavDropdown, DropdownMenu, DropdownItem,DropdownToggle,Button } from 'reactstrap';
import AOS from "aos";

const links = [
  { href: 'https://zeit.co/now', label: 'ZEIT' },
  { href: 'https://github.com/zeit/next.js', label: 'GitHub' }
].map(link => {
  link.key = `nav-link-${link.href}-${link.label}`
  return link
})

const Navigation = (props) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen(!isOpen);

  useEffect(() => {
    AOS.init({
      mirror: true,
      anchorPlacement: 'top-bottom',
      offset: -200
    });
    window.aos = AOS;
  }, []);
  

  return(
  <>
  <div className="bg-secondary top-bar">
    <Container>
      <p className="text-center p-2 m-0"><Link href="/"><a className="text-white mr-3">Home Page</a></Link><Link href="/"><a className="text-white  mr-3">Services</a></Link><Link href="/portfolio"><a className="text-white mr-3">Portfolio</a></Link><Link href="/nearmeseo"><a className="text-white mr-3 bg-dark p-2 text-white">NearMeSEO</a></Link><Link href="/blueprint"><a className="text-white mr-3">Blueprint</a></Link><Link href="/contact"><a className="text-white mr-3">Contact</a></Link></p>
    </Container>
  </div>
  <Navbar color="faded"  bg="light" expand="lg" light>
    <Container className="container-fluid">
      <NavbarBrand  className="mr-auto"><Link href="/nearmeseo/"><a><img src="/images/logo.svg" width="215" height="50" className="nav-logo"/></a></Link></NavbarBrand >
      <NavbarToggler onClick={toggle}  aria-controls="basic-navbar-nav" />
      <Collapse isOpen={isOpen} navbar id="basic-navbar-nav">
        <Nav navbar className="main-navbar ml-auto">
          <UncontrolledDropdown nav inNavbar>
            <DropdownToggle nav caret>
            The Platform
            </DropdownToggle>
            <DropdownMenu className="mega-menu">
              <Row>
                <Col md="5" lg="5" className="left">
                  <DropdownItem>
                    <Link href="#"><a className="nav-link" >Platform Overview</a></Link>
                  </DropdownItem>
                  <DropdownItem>
                    <Link href="/nearmeseo/near-me-seo"><a className="nav-link" >Why Near Me SEO</a></Link>
                  </DropdownItem>
                  <DropdownItem>
                    <Link href="/nearmeseo/packages"><a className="nav-link" >Packages</a></Link>
                  </DropdownItem>
                  <DropdownItem>
                    <Link href="/nearmeseo/services-support"><a className="nav-link" >Services & Support</a></Link>
                  </DropdownItem>

                </Col>
                <Col md="7" lg="7">
                  <Row>
                    <Col md="6" >
                      <DropdownItem>
                        <Link href="/nearmeseo/listings-management"><a className="nav-link" ><span>Local Listings Management</span></a></Link>
                      </DropdownItem>
                      <DropdownItem>
                        <Link href="/nearmeseo/local-pages"><a className="nav-link" >Locator & Local Pages</a></Link>
                      </DropdownItem>
                      <DropdownItem>
                        <Link href="/nearmeseo/reputation-management"><a className="nav-link" >Reputation Management</a></Link>
                      </DropdownItem>

                    </Col>
                    <Col md="6" >
                      <DropdownItem>
                        <Link href="/nearmeseo/social-media-management"><a className="nav-link" >Social Media Management</a></Link>
                      </DropdownItem>
                      <DropdownItem>
                        <Link href="/nearmeseo/proximity-search-optimization"><a className="nav-link" >Proximity Search Optimization</a></Link>
                      </DropdownItem>
                      <DropdownItem>
                        <Link href="/nearmeseo/insights-reporting"><a className="nav-link" >Insights & Reporting </a></Link>
                      </DropdownItem>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </DropdownMenu>
          </UncontrolledDropdown>
          <UncontrolledDropdown nav inNavbar>

            <DropdownToggle nav caret>
              Why We Serve
            </DropdownToggle>
            <DropdownMenu right className="serve">
              <div className="left">
              <DropdownItem>
                <Link href="/nearmeseo/industries"><a className="nav-link" >Industries</a></Link>
              </DropdownItem>
              <DropdownItem>
                <Link href="/nearmeseo/marketers"><a className="nav-link" >Marketers</a></Link>
              </DropdownItem>
              </div>
            </DropdownMenu>
          </UncontrolledDropdown>

          <NavItem><Link href="/nearmeseo/client-stories"><a className="nav-link" >Client Stories</a></Link></NavItem>
          <NavItem><Link href="/nearmeseo/live-demo"><a  ><button type="button" className="btn btn-outline-secondary btn-round ">Live Demo</button></a></Link></NavItem>
        </Nav>
      </Collapse>
    </Container>
  </Navbar>
  </>
)}

export default Navigation
