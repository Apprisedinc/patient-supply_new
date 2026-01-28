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
  Alert,
  Col,
  Container,
  Card,
  CardTitle,
  CardHeader,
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
import Link from "next/link";
import Router from "next/router";

import Layout from "../../../components/Admin/layout";
import Thumb from "../../../components/Admin/thumb";
import ThumbVid from "../../../components/Admin/thumbvid";
import { login, withAuthSync, logout } from "../../../utils/auth";

function Settings({ token, reactive, userData }) {
  const [loading, setLoading] = useState(false);
  const [networkErrors, setNetworkErrors] = useState(false);

  const openTicket = async (values, { setFieldError }) => {
    setNetworkErrors(false);

      setLoading(true);

      window.uplValues = values;
      console.log(values);
      if(values.attachment) {
        var uplFiles = await fileUpload(values.attachment);
        uplValues.attachment = uplFiles.file.path;
      }

      try {
        const response = await fetch("/api/ticket/add", {
          method: "POST",
          headers: { "Content-Type": "application/json", authorization: JSON.stringify({ token }) },
          body: JSON.stringify(uplValues)
        });
        if (response.status === 200) {
          setLoading(false);
          Router.push("/dashboard/tickets");
        } else if (response.status === 409) {
          setFieldError("url", "That url is already taken.");
        } else {
          console.log("Adding failed.");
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

  return (

    <Layout reactive={reactive} pageTitle="Settings">
      <div className="content">
        <Container>
          <Card className="card-user">
            <CardHeader>
              <CardTitle tag="h5">Open a Ticket</CardTitle>
            </CardHeader>
            <CardBody>
            <Formik
              initialValues={{
                category: "Other",
                urgency: "Low"
              }}
              validationSchema={Yup.object({
                title: Yup.string().required("Please enter short description."),
                urgency: Yup.string().required("Please select urgency."),
              })}
              onSubmit={openTicket}
            >
              {formik => (
                <Form noValidate onSubmit={formik.handleSubmit} >
                    <Row>
                      <Col className="pr-1" md="6">
                        <FormGroup>
                          <label>Category</label>
                          <select name="category" id="category" class="form-control" onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.category}
                            invalid={formik.touched.category && !!formik.errors.category}>
                            <option value="Website">Website</option>
                            <option value="Emails">Emails</option>
                            <option value="SEO">SEO</option>
                            <option value="Social Media">Social Media</option>
                            <option value="General Question">General Question</option>
                            <option value="Other" selected>Other</option>
                          </select>
                          <FormFeedback>{formik.errors.category}</FormFeedback>

                        </FormGroup>
                      </Col>
                      <Col className="pl-1" md="6">
                        <FormGroup>
                          <label>Urgency</label>
                          <select name="urgency" id="urgency" class="form-control"   onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.urgency}
                            invalid={formik.touched.urgency && !!formik.errors.urgency}>
                            <option value="Low" selected>Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                          </select>
                        <FormFeedback>{formik.errors.urgency}</FormFeedback>

                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col md="12">
                        <FormGroup>
                          <label>Short Description</label>
                          <Input
                            defaultValue=""
                            placeholder="Short Description"
                            type="text"
                            name="title"
                            id="title"
                            type="text"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.title}
                            invalid={formik.touched.title && !!formik.errors.title}
                          />
                          <FormFeedback>{formik.errors.title}</FormFeedback>
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col md="12">
                        <FormGroup>
                          <label>Details</label>
                          <Input
                            type="textarea"
                            placeholder="Details..."
                            name="details"
                            id="details"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.details}
                            invalid={formik.touched.details && !!formik.errors.details}
                          />
                          <FormFeedback>{formik.errors.details}</FormFeedback>
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col md="12">
                      <FormGroup>

                        <label for="attachment">
                          <p>Attachment</p>
                        </label>
                        <Input id="attachment" name="attachment" type="file" onChange={(event) => {
                          formik.setFieldValue("attachment", event.currentTarget.files[0]);
                        }} />
                        <FormFeedback>{formik.errors.attachment}</FormFeedback>

                      </FormGroup>
                      </Col>
                    </Row>


                    <Row>
                      <div className="update ml-auto mr-auto">
                        <Button
                          className="btn-round"
                          color="primary"
                          type="submit"
                        >
                          Open Ticket
                        </Button>
                      </div>
                    </Row>
                  </Form>
                )}
              </Formik>

            </CardBody>
          </Card>
        </Container>
      </div>
    </Layout>
  );
}

// Get profile data for form
Settings.getInitialProps = async ctx => {
  // Grab user _id from auth cookie
  const { token } = nextCookie(ctx);

  try {
    // Ask for user data from profile API
    const response = await fetch(process.env.HOST + "/api/profile", {
      credentials: "include",
      headers: {
        authorization: JSON.stringify({ token })
      }
    });

    if (response.ok) {
      // Insert profile data into props
      const props = response.json();
      return props;
    } else {
      return logout();
    }
  } catch (err) {
    return logout();
  }
};

export default withAuthSync(Settings);
