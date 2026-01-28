import React from 'react'
import App from 'next/app';
import Router, {withRouter} from 'next/router';
import NextNProgress from '../components/progress';
import Head from 'next/head'

// Temporarily commented out to debug
// import ReactPixel from 'react-facebook-pixel';
// import ReactGA from 'react-ga';
// import TagManager from 'react-gtm-module'
// import { hotjar } from 'react-hotjar';

// CSS/SCSS imports - Restoring original SCSS imports for proper styling
import 'bootstrap/scss/bootstrap.scss';
import "../scss/custom.scss";
import "../scss/creative-tim/scss/paper-dashboard.scss";
import '../scss/style.scss';
import '../css/materialdesignicons.min.css';
import '../css/colors/default.css';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import 'react-modal-video/scss/modal-video.scss';
import 'aos/dist/aos.css';
import 'react-image-lightbox/style.css';
import 'react-html5video/dist/styles.css';
import '../scss/nearmeseo/custom.scss';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { ParallaxProvider } from 'react-scroll-parallax';



class Tracking extends React.Component {
    componentDidMount () {
        if (typeof window !== 'undefined') {
          window.fbAsyncInit = function() {
            if (window.FB) {
              window.FB.init({
                xfbml            : true,
                version          : 'v10.0'
              });
            }
          };
          (function(d, s, id) {
            var js, fjs = d.getElementsByTagName(s)[0];
            if (d.getElementById(id)) return;
            js = d.createElement(s); js.id = id;
            js.src = 'https://connect.facebook.net/en_US/sdk/xfbml.customerchat.js';
            fjs.parentNode.insertBefore(js, fjs);
          }(document, 'script', 'facebook-jssdk'));
        }
    }
    render () {
        return null;
    }
}
const TrackingCode = withRouter(Tracking);


export default class MyApp extends App {
    constructor(props) {
      super(props);
    }
    render()  {
      const { Component, pageProps } = this.props;
      return  ( <>
        <Head>
        <meta property="og:image" content="/image.jpg" />
        <script type="application/ld+json" dangerouslySetInnerHTML={ { __html: `
         {
           "@context": "https://schema.org/",
           "@type": "WebSite",
           "name": "Apprised Marketing",
           "url": "https://apprisedmarketing.com/",
           "potentialAction": [{
             "@type": "SearchAction",
             "target": "https://apprisedmarketing.com/#/search?q={search_term_string}Home",
             "query-input": "required name=search_term_string"
           },
           {
             "@type": "SearchAction",
             "target": "https://apprisedmarketing.com/website-design/search?q={search_term_string}websites",
             "query-input": "required name=search_term_string"
           },
           {
             "@type": "SearchAction",
             "target": "https://apprisedmarketing.com/search-engine-optimization/search?q={search_term_string}seo",
             "query-input": "required name=search_term_string"
           },
           {
             "@type": "SearchAction",
             "target": "https://apprisedmarketing.com/google-ads-ppc-management/search?q={search_term_string}google ads ppc management",
             "query-input": "required name=search_term_string"
           },
           {
             "@type": "SearchAction",
             "target": "https://apprisedmarketing.com/social-media-marketing/search?q={search_term_string}paid social media ads",
             "query-input": "required name=search_term_string"
           },
           {
             "@type": "SearchAction",
             "target": "https://apprisedmarketing.com/content-creation/search?q={search_term_string}smm",
             "query-input": "required name=search_term_string"
           },
           {
             "@type": "SearchAction",
             "target": "https://apprisedmarketing.com/portfolio/search?q={search_term_string}case studies",
             "query-input": "required name=search_term_string"
           },
           {
             "@type": "SearchAction",
             "target": "https://apprisedmarketing.com/contact/search?q={search_term_string}contact",
             "query-input": "required name=search_term_string"
           },
           {
             "@type": "SearchAction",
             "target": "https://apprisedmarketing.com/career/search?q={search_term_string}career",
             "query-input": "required name=search_term_string"
           }]
         }`}} />
         <script type="application/ld+json" dangerouslySetInnerHTML={ { __html: `
           {
             "@context": "https://schema.org",
             "@type": "ProfessionalService",
             "name": "Apprised Marketing",
             "image": "https://apprisedmarketing.com/_next/static/images/9242231d03b4e9bbc04d1d842c052d35.png",
             "@id": "https://apprisedmarketing.com/#localBusiness",
             "url": "https://apprisedmarketing.com/",
             "telephone": "+1 716-817-0346",
             "priceRange": "USD",
             "address": {
               "@type": "PostalAddress",
               "streetAddress": "9735 Main St Suite C1",
               "addressLocality": "Clarence",
               "addressRegion": "NY",
               "postalCode": "14031",
               "addressCountry": "US"
             },
             "geo": {
               "@type": "GeoCoordinates",
               "latitude": 42.9728522,
               "longitude": -78.62695939999999
             },
             "openingHoursSpecification": [{
               "@type": "OpeningHoursSpecification",
               "dayOfWeek": [
                 "Monday",
                 "Tuesday",
                 "Wednesday",
                 "Thursday",
                 "Friday",
                 "Saturday"
               ],
               "opens": "09:00 Am",
               "closes": "07:00 Pm"
             },{
               "@type": "OpeningHoursSpecification",
               "dayOfWeek": "Sunday",
               "opens": "09:00 Am",
               "closes": "12:00 Pm"
             }]
           }
         `}} />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0], j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src= 'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f); })(window,document,'script','dataLayer','GTM-5QW4582');`
          }}
        /> 

      </Head>

        <div>
           <NextNProgress />
           <ParallaxProvider>
          <Component {...pageProps} />
          </ParallaxProvider>
          <TrackingCode/>
          <div id="fb-root"/>
         
          <script async src="https://my.apprised.app/pixel/63bee130ec3318504d0f6c6c40b8530b"></script>
          <noscript  dangerouslySetInnerHTML={{
            __html: '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5QW4582" height="0" width="0" style="display:none visibility:hidden"></iframe>'
          }}/>

        </div>
      </>);
    }
}
