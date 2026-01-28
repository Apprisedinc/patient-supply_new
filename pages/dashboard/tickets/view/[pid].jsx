/*

This page has been adapted from Paper Dashboard React, v1.1.0, by Creative Tim.

=========================================================
* Paper Dashboard React - v1.1.0
=========================================================

* Product Page: https://www.creative-tim.com/product/paper-dashboard-react
* Copyright 2019 Creative Tim (https://www.creative-tim.com)

* Licensed under MIT (https://github.com/creativetimofficial/paper-dashboard-react/blob/master/LICENSE.md)

* Coded by Creative Tim

=========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

*/

/*
 *  Portions of this page have been adapted from the Next.js example app
 *  with-cookie-auth, by ZEIT, Inc.
 *    https://github.com/zeit/next.js/tree/canary/examples/with-cookie-auth
 */

"use strict";

import React, { useState } from "react";
import {
  Col,
  Container,
  Card,
  CardTitle,
  CardHeader,
  CardFooter,
  CardBody,
  Form,
  FormGroup,
  Label,
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  Input,
  FormFeedback,
  FormText,
  Row,
  Button,
  Spinner,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter
} from "reactstrap";
import { Formik } from "formik";
import * as Yup from "yup";
import nextCookie from "next-cookies";
import fetch from "isomorphic-unfetch";
import { useRouter, Router } from "next/router";
import Link from "next/link";
import Moment from 'react-moment';

import Layout from "../../../../components/Admin/layout";
import Thumb from "../../../../components/Admin/thumb";
import ThumbVid from "../../../../components/Admin/thumbvid";
import { login, withAuthSync, logout } from "../../../../utils/auth";

function Settings({ token, reactive, ticketData }) {
  const [loading, setLoading] = useState(false);
  const [networkErrors, setNetworkErrors] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [updateNetworkErrors, setUpdateNetworkErrors] = useState(false);
  const [updateProhibited, setUpdateProhibited] = useState(false);

  const addMessage = async (values, { setFieldError }) => {
    setNetworkErrors(false);

      setLoading(true);
      var uplValues = values;

      if(values.attachment) {
        var uplFiles = await fileUpload(values.attachment);
        uplValues.attachment = uplFiles.file.path;
      }

      var thedata = {...uplValues, pid: ticketData._id};
      try {
        const response = await fetch("/api/ticket/addmessage", {
          method: "POST",
          headers: { "Content-Type": "application/json", authorization: JSON.stringify({ token })},
          body: JSON.stringify(thedata)
        });
        if (response.status === 200) {
          window.location.reload();
        }  else {
          console.log("Sending Message failed.");
          // https://github.com/developit/unfetch#caveats
          let error = new Error(response.statusText);
          error.response = response;
          throw error;
        }
      } catch (err) {
        console.error(
          "You have an error in your code or there are network issues.",
          err
        );
        setNetworkErrors(true);
      }

    setLoading(false);
  }
  {  console.log(ticketData);  }
  const fileUpload = async (file) => {
    const formData = new FormData();
    formData.append('file',file, file.name);
    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData
    }).then(response => {
    if (response.ok) {
      return response;
    }
    // convert non-2xx HTTP responses into errors:
    const error = new Error(response.statusText);
    error.response = response;
    return Promise.reject(error);
  })
  .then(response => response.json())
  .then(data => {
    return data;
  });
    return response;
  }

  const toggleUpdateModal = () => {
    setUpdateModal(!updateModal);
    setTimeout(setUpdateNetworkErrors, 1000, false); // Wait for modal animation to finish
    setTimeout(setUpdateProhibited, 1000, false);
  };

  const closeModalBtn = (
    <button className="close" onClick={toggleUpdateModal} disabled={deleting}>
      &times;
    </button>
  );

  const closeTicket = async () => {
    setDeleting(true);

    try {
      const response = await fetch("/api/ticket/edit/"+ticketData._id, {
        method: "POST",
        headers: { "Content-Type": "application/json", authorization: JSON.stringify({ token }) },
        body: JSON.stringify({ status: "Closed" })
      });


      if (response.status === 200 || response.status === 401) {
        setDeleting(false);
        Router.push("/dashboard/tickets");
      } else if (response.status === 403) {
        setUpdateProhibited(true);
      } else {
        let error = new Error(response.statusText);
        error.response = response;
        throw error;
      }
    } catch (err) {
      console.error(
        "You have an error in your code or there are network issues.",
        err
      );
      setUpdateNetworkErrors(true);
    }

    setDeleting(false);
  };


  return (
    <Layout reactive={reactive} pageTitle="Settings">
      <div className="content">
        <Container fluid>
          <Card className="card-user">
            <CardHeader>
              <Row>
                <Col md="8" xs="7">
                <p className="card-category">{ticketData.author[0].name} ({ticketData.author[0].username})</p>
                    <CardTitle tag="h2">{ticketData.title} </CardTitle>
                  <p className="font-italic ">Category: {ticketData.category}, Urgency: {ticketData.urgency}</p>

                </Col>
                <Col md="4" xs="5">
                <Button
                  onClick={toggleUpdateModal}
                  color="danger"
                >
                  Close the ticket.
                </Button>

                </Col>
              </Row>
              <hr />
              <table className="mx-3" style={{ }}>
                <tbody>
                <tr>
                  <td style={{width:"70%" }}><p className="">{ticketData.details}</p>{ticketData.attachment && <p className="font-italic"><a href={"/"+ticketData.attachment} target="_blank">{ticketData.attachment.replace('uploads\/','')}</a></p>}</td>
                  <td><p className="p-2"><Moment fromNow ago>{ticketData.dateAdded}</Moment> ago</p></td>
                  <td><p className="p-2   font-italic">{ticketData.author[0].name} ({ticketData.author[0].username})</p></td>
                </tr>

                {console.log(ticketData.messages)}
              {ticketData.messages.map( (message) =>
                (
                  <tr style={{borderTop: "1px solid #eee"}}>
                  <td style={{width:"70%" }}><p className="">{message.message} </p>{message.attachment && <p className="font-italic"><a href={"/"+message.attachment} target="_blank">{message.attachment.replace('uploads\/','')}</a></p>}</td>
                  <td><p className="p-2"><Moment fromNow ago>{message.dateAdded}</Moment> ago</p> </td>
                  <td><p className="p-2 font-italic">{message.author[0].name} ({message.author[0].username})</p></td>
                  </tr>
                ))}
                </tbody>
              </table>

            </CardHeader>
            <CardFooter>

            <Formik
            initialValues={{
            }}
              validationSchema={Yup.object({
                message: Yup.string().required("Please enter your message."),
              })}
              onSubmit={addMessage}
            >
              {formik => (
                <Form noValidate onSubmit={formik.handleSubmit}>

                    <Row>
                    <Col md="12">
                        <FormGroup>
                          <label>Message</label>
                          <Input
                            type="textarea"
                            placeholder="Your Message..."
                            name="message"
                            id="message"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.message}
                            invalid={formik.touched.message && !!formik.errors.message}

                          />
                        </FormGroup>
                      </Col>
                      <Col md="6">
                          <p className="m-0">Attachment:</p>
                        <Input id="attachment" name="attachment" className="d-inline-block" type="file" onChange={(event) => {
                          formik.setFieldValue("attachment", event.currentTarget.files[0]);
                        }} />
                        <FormFeedback>{formik.errors.attachment}</FormFeedback>

                      </Col>
                      <Col md="6">

                      <div className="update ml-auto mr-auto text-right">
                        <Button
                          className="btn-round d-inline"
                          color="primary"
                          type="submit"
                        >
                          Send Message
                        </Button>
                      </div>
                      </Col>

                    </Row>

                    <Modal
                      isOpen={updateModal}
                      centered
                      toggle={toggleUpdateModal}
                    >
                      <ModalHeader
                        toggle={toggleUpdateModal}
                        close={closeModalBtn}
                      >
                        Close the ticket.
                      </ModalHeader>
                      <ModalBody>Are you sure?</ModalBody>
                      <ModalFooter>
                        {updateNetworkErrors || updateProhibited ? (
                          <div className="text-danger">
                            {updateNetworkErrors
                              ? "One of us is experiencing network errors 😞"
                              : "Deleting the demo account is prohibited."}
                          </div>
                        ) : (
                          <>
                            <Button
                              color="secondary"
                              onClick={toggleUpdateModal}
                              disabled={deleting}
                            >
                              Cancel
                            </Button>
                            <Button
                              color="danger"
                              onClick={closeTicket}
                              disabled={deleting}
                            >
                              {deleting ? (
                                <Spinner size="sm" />
                              ) : (
                                "Yes, Close the ticket"
                              )}
                            </Button>
                          </>
                        )}
                      </ModalFooter>
                    </Modal>

                    </Form>
                  )}
                </Formik>
            </CardFooter>
          </Card>
        </Container>
      </div>
    </Layout>
  );
}

Settings.getInitialProps = async ctx => {
  // Grab user _id from auth cookie
  const { token } = nextCookie(ctx);
  const { pid } = ctx.query;

  const pathname = ctx.pathname;
  try {
    // Construct the URL properly
    let apiUrl = `/api/ticket/${pid}`;
    if (ctx.req) {
      const protocol = ctx.req.headers['x-forwarded-proto'] || (ctx.req.connection.encrypted ? 'https' : 'http');
      const host = ctx.req.headers.host;
      apiUrl = `${protocol}://${host}/api/ticket/${pid}`;
    } else if (typeof window !== 'undefined') {
      apiUrl = `${window.location.origin}/api/ticket/${pid}`;
    } else if (process.env.HOST) {
      apiUrl = process.env.HOST + `/api/ticket/${pid}`;
    }
    
    // Ask for user data from profile API
    const response = await fetch(apiUrl, {
      credentials: "include",
      headers: {
        authorization: JSON.stringify({ token })
      }
    });

    if (response.ok) {
      // Insert profile data into props
      const props = await response.json();
      return props;
    } else {
      return logout();
    }
  } catch (err) {
    return logout();
  }
};
export default withAuthSync(Settings);
