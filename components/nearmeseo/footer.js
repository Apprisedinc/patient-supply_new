import React from 'react'
import Link from 'next/link'
import { Container, Row, Col, Collapse, Navbar, NavbarToggler, NavbarBrand, Nav, NavItem, NavLink,UncontrolledDropdown, Dropdown, NavDropdown, DropdownMenu, DropdownItem,DropdownToggle,Button } from 'reactstrap'

const links = [
  { href: 'https://zeit.co/now', label: 'ZEIT' },
  { href: 'https://github.com/zeit/next.js', label: 'GitHub' }
].map(link => {
  link.key = `nav-link-${link.href}-${link.label}`
  return link
})

const Navigation = () => (
  <>
  <footer className="main-footer">
    <Container >
      <Row>
        <Col lg="3">
          <img src="/images/logo.svg" className="footer-logo"/>
          <div className="footer-address">9735 Main St Suite C1,<br/>Clarence, NY 14031,<br/>United States</div>
          <div className="footer-phone">(424) 322-5300</div>
          <a href="mailto:lorem@ipsum.com" className="footer-email">lorem@ipsum.com</a>
        </Col>
      </Row>
    </Container>
  </footer>
  </>
)

export default Navigation
