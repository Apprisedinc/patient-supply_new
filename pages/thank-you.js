// React Basic and Bootstrap
import React, { Component } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from 'reactstrap';
import Head from 'next/head'
import Nav from '../components/Layout/Topbar'
import Footer from '../components/Layout/Footer'
import ResponsiveEmbed  from 'react-responsive-embed'

// import images
import img404 from '../images/404.png';

class PageError extends Component {

    constructor(props) {
        super(props);
        this.state = {

        }
    }
    componentDidMount () {


      const script = document.createElement("script");
      script.innerHTML = ` var ifr = document.getElementById("JotFormIFrame-210607707663153");
      if (ifr) {
        var src = ifr.src;
        var iframeParams = [];
        if (window.location.href && window.location.href.indexOf("?") > -1) {
          iframeParams = iframeParams.concat(window.location.href.substr(window.location.href.indexOf("?") + 1).split('&'));
        }
        if (src && src.indexOf("?") > -1) {
          iframeParams = iframeParams.concat(src.substr(src.indexOf("?") + 1).split("&"));
          src = src.substr(0, src.indexOf("?"))
        }
        iframeParams.push("isIframeEmbed=1");
        ifr.src = src + "?" + iframeParams.join('&');
      }
      window.handleIFrameMessage = function(e) {
        if (typeof e.data === 'object') { return; }
        var args = e.data.split(":");
        if (args.length > 2) { iframe = document.getElementById("JotFormIFrame-" + args[(args.length - 1)]); } else { iframe = document.getElementById("JotFormIFrame"); }
        if (!iframe) { return; }
        switch (args[0]) {
          case "scrollIntoView":
            iframe.scrollIntoView();
            break;
          case "setHeight":
            iframe.style.height = args[1] + "px";
            break;
          case "collapseErrorPage":
            if (iframe.clientHeight > window.innerHeight) {
              iframe.style.height = window.innerHeight + "px";
            }
            break;
          case "reloadPage":
            window.location.reload();
            break;
          case "loadScript":
            var src = args[1];
            if (args.length > 3) {
                src = args[1] + ':' + args[2];
            }
            var script = document.createElement('script');
            script.src = src;
            script.type = 'text/javascript';
            document.body.appendChild(script);
            break;
          case "exitFullscreen":
            if      (window.document.exitFullscreen)        window.document.exitFullscreen();
            else if (window.document.mozCancelFullScreen)   window.document.mozCancelFullScreen();
            else if (window.document.mozCancelFullscreen)   window.document.mozCancelFullScreen();
            else if (window.document.webkitExitFullscreen)  window.document.webkitExitFullscreen();
            else if (window.document.msExitFullscreen)      window.document.msExitFullscreen();
            break;
        }
        var isJotForm = (e.origin.indexOf("jotform") > -1) ? true : false;
        if(isJotForm && "contentWindow" in iframe && "postMessage" in iframe.contentWindow) {
          var urls = {"docurl":encodeURIComponent(document.URL),"referrer":encodeURIComponent(document.referrer)};
          iframe.contentWindow.postMessage(JSON.stringify({"type":"urls","value":urls}), "*");
        }
      };
      if (window.addEventListener) {
        window.addEventListener("message", handleIFrameMessage, false);
      } else if (window.attachEvent) {
        window.attachEvent("onmessage", handleIFrameMessage);
      }`;

      document.body.appendChild(script);

    }
  
    render() {

        return (
            <React.Fragment>
                  <Head>
                    <title>Thank You - Apprised Marketing</title>
                    <link rel='icon' href='/favicon.ico' />
                  </Head>

                  <Nav />

                  <div className="back-to-home rounded d-none d-sm-block">
                      <Link href="/" className="text-white rounded d-inline-block text-center"><i className="mdi mdi-home"></i></Link>
                  </div>

                  <section id="funnel" className=" thank-you-form-section" >
                    <Container className="pb-md-5 mt-0 mt-md-4  ">
                      <Row className="align-items-center">
                        <Col xs="12" lg={{size: 8, offset: 2}} className="text-center mb-4" >
                          <div className="text-primary text-uppercase mt-5 mb-2 h6">YOUR BLUEPRINT HAS BEEN EMAILED TO YOU
  </div>
                          <div className=" mb-2 h4">In the meantime, complete our quiz to get a report to find out the changes you need to make to your website to generate 60+ leads every month.</div>
                        </Col>
                        <Col lg={{size: 10, offset: 1}} xs={{size: 12}} className="funnel-video-box">
                          <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="300" className="circle circle-1"/>
                          <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="600" className="circle circle-2"/>
                          <div className="funnel-video">
                              <iframe
                              id="JotFormIFrame-210607707663153"
                              title="WDPF Website Questionnaire Template"
                              onload="window.parent.scrollTo(0,0)"
                              allowtransparency="true"
                              allowfullscreen="true"
                              allow="geolocation; microphone; camera"
                              src="https://form.jotform.com/230085283672154"
                              frameborder="0"
                               style={{"minWidth": "100%", "height":"500px","border":"none", position: "relative", zIndex: 9, overflow: 'hidden', borderRadius: '15px'}}>
                               scrolling="no"
                             >
                             </iframe>
                          </div>
                        </Col>
                      </Row>
                    </Container>

                  </section>
                  <div className="shape-wrap position-relative">
                      <div className="no-zoom shape text-light">
                          <svg width="2099" height="130" viewBox="0 0 2099 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M0 129.778C1006.5 -161 2099 129.778 2099 129.778H0Z" fill="white"/>
                          </svg>

                      </div>
                  </div>

                  <section className="py-5 my-2 bg-white d-flex align-items-center">
                              <Container>
                                  <Row className="justify-content-center">
                                      <Col lg={9} md={12} className="text-center">


                                      </Col>
                                  </Row>

                                  <Row>
                                      <Col md="12" className="text-center">
                                          <a href="javascript:window.history.back();" className="btn btn-outline-primary mt-4 mr-2">Go Back</a>
                                          <a href="tel:7168170346" className="btn btn-primary mt-4">Call Us</a>
                                      </Col>
                                  </Row>
                              </Container>
                  </section>
                <Footer />

            </React.Fragment>
        );
    }
}
export default PageError;
