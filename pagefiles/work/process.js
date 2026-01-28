import React, { Component } from 'react';
import Link from 'next/link';
import { Container,Row, Col, UncontrolledTooltip } from "reactstrap";

//Import Components
import SectionTitle from "../../components/Shared/section-title";
import PageBreadcrumb from "../../components/Shared/page-breadcrumb";

//Import Images
import industrial from "../../images/icon/factory.svg";
import national from "../../images/icon/boss.svg";
import charity from "../../images/icon/profit.svg";
import ecommerce from "../../images/icon/shopping-cart.svg";
import sports from "../../images/icon/sports-and-competition.svg";
import smallbusiness from "../../images/icon/partnership.svg";

import env21 from "../../images/client/logos/env21.png";
import kistner from "../../images/client/logos/kistner.png";
import upstatesteel from "../../images/client/logos/upstatesteel.png";
import buffalohempmovement from "../../images/client/logos/buffalohempmovement.png";
import switalabernerconstruction from "../../images/client/logos/switalabernerconstruction.png";

import ledtruckcompany from "../../images/client/logos/ledtruckcompany.png";
import fraternitees from "../../images/client/logos/fraternitees.png";
import laxfederation from "../../images/client/logos/laxfederation.png";
import revenuepartners from "../../images/client/logos/revenuepartners.png";

import amgpartyrentals from "../../images/client/logos/amgpartyrentals.png";
import buffaloautoskins from "../../images/client/logos/buffaloautoskins.png";
import salonsorella from "../../images/client/logos/salonsorella.png";
import ryansrentalevents from "../../images/client/logos/ryansrentalevents.png";
import freshwallpaint from "../../images/client/logos/freshwallpaint.png";


import donbellahair from "../../images/client/logos/donbellahair.png";
import buffalobeadbar from "../../images/client/logos/buffalobeadbar.png";

import catchingdreamscharters from "../../images/client/logos/catchingdreamscharters.png";
import salehhairfoundation from "../../images/client/logos/salehhairfoundation.png";

import mdxlax from "../../images/client/logos/mdxlax.png";
import bla from "../../images/client/logos/bla.png";

class Process extends Component {
    state = {
        clientTypes: [
          {
            type_id: 1,
            type_name: "Industrial",
            icon: industrial,
            type_sites: [
              { method_id : 1, link: "https://env21.com/", title : "Environment 21", id : "env21", icon : env21 },
              { method_id : 2, link: "https://www.kistner.com/", title : "Kistner Concrete Inc.", id : "kistner", icon : kistner },
              { method_id : 3, link: "https://www.upstatesteel.com/", title : "UpState Steel", id : "upstatesteel", icon : upstatesteel },
              { method_id : 4, link: "https://buffalohempmovement.com/", title : "Buffalo Hemp Movement", id : "buffalohempmovement", icon : buffalohempmovement },
              { method_id : 4, link: "https://www.switalabernerconstruction.com/", title : "Switala Berner Construction", id : "switalabernerconstruction", icon : switalabernerconstruction },
            ]
          },
          {
            type_id: 2,
            type_name: "National Brands",
            icon: national,

            type_sites: [
              { method_id : 1, link: "https://ledtruckcompany.com/", title : "LED Truck Company", id : "ledtruckcompany", icon : ledtruckcompany },
              { method_id : 2, link: "https://fraternitees.com/", title : "FraterniTees®", id : "fraternitees", icon : fraternitees },
              { method_id : 2, link: "https://www.laxfederation.com/", title : "Lax Federation", id : "laxfederation", icon : laxfederation },
              { method_id : 2, link: "https://revenuepartners.org/", title : "Revenue Partners", id : "revenuepartners", icon : revenuepartners },
            ]
          },
          {
            type_id: 3,
            type_name: "Small Business",
            icon: smallbusiness,
            type_sites: [
              { method_id : 1, link: "https://amgpartyrentals.com/", title : "AMG Party Rentals", id : "amgpartyrentals", icon : amgpartyrentals },
              { method_id : 2, link: "https://buffaloautoskins.com/", title : "Buffalo Auto Skins", id : "buffaloautoskins", icon : buffaloautoskins },
              { method_id : 2, link: "https://www.salonsorella716.com/", title : "Salon Sorella", id : "salonsorella", icon : salonsorella },
              { method_id : 2, link: "https://ryansrentalevents.com/", title : "Ryan's Rental Events", id : "ryansrentalevents", icon : ryansrentalevents },
              { method_id : 2, link: "https://www.freshwallpaint.com/", title : "Fresh Wall Paint", id : "freshwallpaint", icon : freshwallpaint },
            ]
          },
          {
            type_id: 4,
            type_name: "E-Commerce",
            icon: ecommerce,
            type_sites: [
              { method_id : 1, link: "https://donbellahair.store/", title : "Don Bella Hair", id : "donbellahair", icon : donbellahair },
              { method_id : 2, link: "https://buffalobeadbar.com/", title : "Buffalo Bead Bar", id : "buffalobeadbar", icon : buffalobeadbar },
            ]
          },
          {
            type_id: 5,
            type_name: "Charity",
            icon: charity,

            type_sites: [
              { method_id : 1, link: "https://www.catchingdreamscharters.org/", title : "Catching Dreams Charters", id : "catchingdreamscharters", icon : catchingdreamscharters },
              { method_id : 2, link: "https://salehhairfoundation.org/", title : "Saleh Hair Foundation", id : "salehhairfoundation", icon : salehhairfoundation },
            ]
          },
          {
            type_id: 6,
            type_name: "Sports",
            icon: sports,
            type_sites: [
              { method_id : 1, link: "https://www.mdxlax.com/", title : "MDX Lacrosse ", id : "mdxlax", icon : mdxlax },
              { method_id : 2, link: "#", title : "Buffalo Lacrosse Academy", id : "bla", icon : bla },
            ]
          },
        ],
        pathItems : [
            //id must required
            { id : 1, name : "Home", link : "/" },
            { id : 2, name : "Our Work" },
        ],

    }

    render() {
        return (
            <React.Fragment>
                <PageBreadcrumb title="Our Work" pathItems = {this.state.pathItems} />
                    <div className="position-relative">
                        <div className="shape overflow-hidden text-white">
                            <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
                            </svg>
                        </div>
                    </div>


                <section className="section pb-0">

                <Container>
                    <Row className="justify-content-center">  {
                    this.state.clientTypes.map((type, key) =>  <Col xs="12" md="6" className="my-4 text-center ">
                            <div className="single-industry h-100  p-3 rounded border">
                              <div className="icon">
                                  <img src={type.icon} className="avatar avatar-medium" alt=""/>
                              </div>

                              <div className="section-title mt-3 mb-20">
                                  <h3 className="title mb-4">{type.type_name}</h3>
                              </div>
                              <div>
                                  {
                                      type.type_sites.map((client, key) =>
                                          <a href={client.link}  key={key}>
                                              <img src={client.icon} className="img-fluid avatar avatar-big mr-3 rounded-pill shadow" id={client.id} alt=""/>
                                              <UncontrolledTooltip placement="top" target={client.id}>
                                                  {client.title}
                                              </UncontrolledTooltip>
                                          </a>
                                      )
                                  }
                              </div>
                            </div>
                        </Col>)
                    }
                    </Row>
                </Container>
            </section>
            </React.Fragment>
        );
    }
}

export default Process;
