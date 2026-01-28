import React from 'react'

import { Container, Row, Col,  Form, FormControl, Button } from 'reactstrap'
import { Parallax } from 'react-scroll-parallax';

class Clients extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {

    return (
      <section className="section" id="directory">
      <Container>
      <div className="row align-items-center">
        <div className="col-lg-4 offset-lg-4  text-center">
          <Parallax className="directions-img" y={[-25, 30]} tagOuter="figure">
          <img className=" img-fluid" src="/images/directions.png"/>
          </Parallax>
          <p className="h3">From 5000+ niche industry directories to heavy-hitters like Google and Yelp, we’ll make sure you get found.</p>
          <Button color="secondary" size="lg" block>OUR DIRECTORY PARTNERS</Button>
        </div>
      </div>
      </Container>
      </section>

)}

 }

export default Clients
