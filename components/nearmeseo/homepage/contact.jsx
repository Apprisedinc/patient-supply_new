import React from 'react'
import { Container, Row, Col,  Form, FormControl, Button } from 'reactstrap'

class Clients extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {

    return (
      <section className="section" id="hello">
      <Container>
      <div className="row align-items-center">
        <div className="col-lg-4 offset-lg-4  text-center">
        <img className="img-fluid" src="/images/hello.svg"/>
          <p className="h3">It all starts with a hello.</p>
          <p>Connect with our team to learn more about our tailored services and customizable packages..</p>
          <Button color="primary" size="lg" block>BUY NOW</Button>

        </div>
      </div>
      </Container>
      </section>

)}

 }

export default Clients
