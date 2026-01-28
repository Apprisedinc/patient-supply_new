// React Basic and Bootstrap
import React, { Component } from 'react';
import { Container, Row, Col, Card, CardBody, Collapse } from 'reactstrap';
import Head from 'next/head'
import Nav from '../components/Layout/Topbar'
import Footer from '../components/Layout/Footer'

//Import components
import PageBreadcrumb from "../components/Shared/page-breadcrumb";

class PageTerms extends Component {

	constructor(props) {
		super(props);
		this.state = {
			pathItems: [
				//id must required
				{ id: 1, name: "Home", link: "/index" },
				{ id: 2, name: "Terms of Services" },
			],
			t1: true,
			t2: false,
			t3: false,
			t4: false
		}
	}

	render() {

		return (
			<React.Fragment>
				{/* breadcrumb */}
				<Head>
					<title>Terms of Services - Apprised Marketing</title>
					<link rel='icon' href='/favicon.ico' />
				</Head>

				<Nav />

				<PageBreadcrumb title="Terms of Services" pathItems={this.state.pathItems} />
				<div className="position-relative">
					<div className="shape overflow-hidden text-white">
						<svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M0 48H1437.5h5880V0h5160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
						</svg>
					</div>
				</div>

				<section className="section">
					<Container>
						<Row className="justify-content-center">
							<Col lg={9}>
								<div className="p-4 shadow border rounded">
									<h5>Welcome to Apprised Marketing</h5>
									<p>These terms and conditions outline the rules and regulations for the use of Apprised Marketing's Website.</p> <br />
									<p>By accessing this website we assume you accept these terms and conditions in full. Do not continue to use Apprised Marketing's website
										if you do not accept all of the terms and conditions stated on this page.</p>
									<p>The following terminology applies to these Terms and Conditions, Privacy Statement and Disclaimer Notice
										and any or all Agreements: "Client", "You" and "Your" refers to you, the person accessing this website
										and accepting the Company's terms and conditions. "The Company", "Ourselves", "We", "Our" and "Us", refers
										to our Company. "Party", "Parties", or "Us", refers to both the Client and ourselves, or either the Client
										or ourselves. All terms refer to the offer, acceptance and consideration of payment necessary to undertake
										the process of our assistance to the Client in the most appropriate manner, whether by formal meetings
										of a fixed duration, or any other means, for the express purpose of meeting the Client's needs in respect
										of provision of the Company's stated services/products, in accordance with and subject to, prevailing law
										of . Any use of the above terminology or other words in the singular, plural,
										capitalisation and/or he/she or they, are taken as interchangeable and therefore as referring to same.</p><h5>Cookies</h5>
									<p>We employ the use of cookies. By using Apprised Marketing's website you consent to the use of cookies
										in accordance with Apprised Marketing's privacy policy.</p><p>Most of the modern day interactive web sites
											use cookies to enable us to retrieve user details for each visit. Cookies are used in some areas of our site
											to enable the functionality of this area and ease of use for those people visiting. Some of our
											affiliate / advertising partners may also use cookies.</p><h5>License</h5>
									<p>Unless otherwise stated, Apprised Marketing and/or it's licensors own the intellectual property rights for
										all material on Apprised Marketing. All intellectual property rights are reserved. You may view and/or print
										pages from apprised.net for your own personal use subject to restrictions set in these terms and conditions.</p>
									<p>You must not:</p>
									<ol>
										<li>Republish material from apprised.net</li>
										<li>Sell, rent or sub-license material from apprised.net</li>
										<li>Reproduce, duplicate or copy material from apprised.net</li>
									</ol>
									<p>Redistribute content from Apprised Marketing (unless content is specifically made for redistribution).</p>
									<h5>Hyperlinking to our Content</h5>
									<ol>
										<li>The following organizations may link to our Web site without prior written approval:
											<ol>
												<li>Government agencies;</li>
												<li>Search engines;</li>
												<li>News organizations;</li>
												<li>Online directory distributors when they list us in the directory may link to our Web site in the same
													manner as they hyperlink to the Web sites of other listed businesses; and</li>
												<li>Systemwide Accredited Businesses except soliciting non-profit organizations, charity shopping malls,
													and charity fundraising groups which may not hyperlink to our Web site.</li>
											</ol>
										</li>
									</ol>
									<ol start="2">
										<li>These organizations may link to our home page, to publications or to other Web site information so long
											as the link: (a) is not in any way misleading; (b) does not falsely imply sponsorship, endorsement or
											approval of the linking party and its products or services; and (c) fits within the context of the linking
											party's site.
										</li>
										<li>We may consider and approve in our sole discretion other link requests from the following types of organizations:
											<ol>
												<li>commonly-known consumer and/or business information sources such as Chambers of Commerce, American
													Automobile Association, AARP and Consumers Union;</li>
												<li>dot.com community sites;</li>
												<li>associations or other groups representing charities, including charity giving sites,</li>
												<li>online directory distributors;</li>
												<li>internet portals;</li>
												<li>accounting, law and consulting firms whose primary clients are businesses; and</li>
												<li>educational institutions and trade associations.</li>
											</ol>
										</li>
									</ol>
									<p>We will approve link requests from these organizations if we determine that: (a) the link would not reflect
										unfavorably on us or our accredited businesses (for example, trade associations or other organizations
										representing inherently suspect types of business, such as work-at-home opportunities, shall not be allowed
										to link); (b)the organization does not have an unsatisfactory record with us; (c) the benefit to us from
										the visibility associated with the hyperlink outweighs the absence of Apprised Marketing; and (d) where the
										link is in the context of general resource information or is otherwise consistent with editorial content
										in a newsletter or similar product furthering the mission of the organization.</p>

									<p>These organizations may link to our home page, to publications or to other Web site information so long as
										the link: (a) is not in any way misleading; (b) does not falsely imply sponsorship, endorsement or approval
										of the linking party and it products or services; and (c) fits within the context of the linking party's
										site.</p>

									<p>If you are among the organizations listed in paragraph 2 above and are interested in linking to our website,
										you must notify us by sending an e-mail to <a href="mailto:hello@apprisedmarketing.com" title="send an email to hello@apprisedmarketing.com">hello@apprisedmarketing.com</a>.
										Please include your name, your organization name, contact information (such as a phone number and/or e-mail
										address) as well as the URL of your site, a list of any URLs from which you intend to link to our Web site,
										and a list of the URL(s) on our site to which you would like to link. Allow 2-3 weeks for a response.</p>

									<p>Approved organizations may hyperlink to our Web site as follows:</p>

									<ol>
										<li>By use of our corporate name; or</li>
										<li>By use of the uniform resource locator (Web address) being linked to; or</li>
										<li>By use of any other description of our Web site or material being linked to that makes sense within the
											context and format of content on the linking party's site.</li>
									</ol>
									<p>No use of Apprised Marketing's logo or other artwork will be allowed for linking absent a trademark license
										agreement.</p>
									<h5>Iframes</h5>
									<p>Without prior approval and express written permission, you may not create frames around our Web pages or
										use other techniques that alter in any way the visual presentation or appearance of our Web site.</p>
									<h5>Reservation of Rights</h5>
									<p>We reserve the right at any time and in its sole discretion to request that you remove all links or any particular
										link to our Web site. You agree to immediately remove all links to our Web site upon such request. We also
										reserve the right to amend these terms and conditions and its linking policy at any time. By continuing
										to link to our Web site, you agree to be bound to and abide by these linking terms and conditions.</p>
									<h5>Removal of links from our website</h5>
									<p>If you find any link on our Web site or any linked web site objectionable for any reason, you may contact
										us about this. We will consider requests to remove links but will have no obligation to do so or to respond
										directly to you.</p>
									<p>Whilst we endeavour to ensure that the information on this website is correct, we do not warrant its completeness
										or accuracy; nor do we commit to ensuring that the website remains available or that the material on the
										website is kept up to date.</p>
									<h5>Content Liability</h5>
									<p>We shall have no responsibility or liability for any content appearing on your Web site. You agree to indemnify
										and defend us against all claims arising out of or based upon your Website. No link(s) may appear on any
										page on your Web site or within any context containing content or materials that may be interpreted as
										libelous, obscene or criminal, or which infringes, otherwise violates, or advocates the infringement or
										other violation of, any third party rights.</p>
									<h5>Disclaimer</h5>
									<p>To the maximum extent permitted by applicable law, we exclude all representations, warranties and conditions relating to our website and the use of this website (including, without limitation, any warranties implied by law in respect of satisfactory quality, fitness for purpose and/or the use of reasonable care and skill). Nothing in this disclaimer will:</p>
									<ol>
										<li>limit or exclude our or your liability for death or personal injury resulting from negligence;</li>
										<li>limit or exclude our or your liability for fraud or fraudulent misrepresentation;</li>
										<li>limit any of our or your liabilities in any way that is not permitted under applicable law; or</li>
										<li>exclude any of our or your liabilities that may not be excluded under applicable law.</li>
									</ol>
									<p>The limitations and exclusions of liability set out in this Section and elsewhere in this disclaimer: (a)
										are subject to the preceding paragraph; and (b) govern all liabilities arising under the disclaimer or
										in relation to the subject matter of this disclaimer, including liabilities arising in contract, in tort
										(including negligence) and for breach of statutory duty.</p>
									<p>To the extent that the website and the information and services on the website are provided free of charge,
										we will not be liable for any loss or damage of any nature.</p>
									<h5></h5>
									<p></p>
									<h5>Credit & Contact Information</h5>
									<p>If you have any queries regarding any of our terms, please contact us.</p>
								</div>
							</Col>
						</Row>
					</Container>
				</section>
				<Footer />
			</React.Fragment>
		);
	}
}
export default PageTerms;
