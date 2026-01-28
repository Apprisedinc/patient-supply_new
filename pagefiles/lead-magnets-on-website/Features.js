// React Basic and Bootstrap
import React, { Component } from 'react';
import { Row, Col, Container } from 'reactstrap';
import Link from 'next/link';

//Import Components
import SectionTitle from "../../components/Shared/section-title";

import dots from '../../images/conversion/book-dots.png';

class Features extends Component {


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
    window.addEventListener("scroll", this.scrollNavigation, true);

    document.body.appendChild(script);
  }


    constructor(props) {
        super(props);
        this.state = {
            features : [
            ]
        }
    }

    render() {
        return (
            <React.Fragment>
                <section className="section" id="forward">
                    <Container  className=''>
                        {/* section title */}
                        <Row>
                          <Col lg={{size: "6", offset: 3}} md={{size: "10", offset: 1}}>
                            <div className="section-title text-center">
                              <p className="h2 text-primary mb-4">Ready To Move Your Business Forward, Faster?</p>
                            </div>

                          </Col>
                        </Row>
                        <Row className=''>
                          <Col lg={{size: "10", offset: 1}} md={{size: "10", offset: 1}}>
                              <div className='form-wrapper'>
                                <iframe
                                id="JotFormIFrame-210607707663153"
                                title="WDPF Website Questionnaire Template"
                                allowtransparency="true"
                                allowfullscreen="true"
                                allow="geolocation; microphone; camera"
                                src="https://form.jotform.com/230085283672154"
                                frameborder="0"
                                 style={{"minWidth": "100%", "height":"500px","border":"none"}}
                                 scrolling="no"
                               >
                               </iframe>
                             </div>
                             <img src={dots} className=" mover forward-dots" alt="" />

                          </Col>

                        </Row>
                    </Container>
                </section>
            </React.Fragment>
        );
    }
}

export default Features;
