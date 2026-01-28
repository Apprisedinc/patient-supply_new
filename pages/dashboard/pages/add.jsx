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

import React, { useState, useEffect } from "react";
import {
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
import { Router } from "next/router";
import dynamic from 'next/dynamic';
const Editor = dynamic(
  () => import('react-draft-wysiwyg').then(mod => mod.Editor),
  { ssr: false }
)

import Layout from "../../../components/Admin/layout";
import { withAuthSync, logout } from "../../../utils/auth";

function Settings({ token, reactive, userData }) {
  const [updating, setUpdating] = useState(false);
  const [updated, setUpdated] = useState(false);
  const [updateNetworkErrors, setUpdateNetworkErrors] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteNetworkErrors, setDeleteNetworkErrors] = useState(false);
  const [deleteProhibited, setDeleteProhibited] = useState(false);
  const [editor, setEditor] = useState(false);

  useEffect(() => {
    setEditor(true)
  })

  const submitProfileUpdates = async (values, { resetForm, setFieldError }) => {
    // Remove `profile updated` or `network errors` if there
    setUpdated(false);
    setUpdateNetworkErrors(false);

    // Make sure password fields match
    if (values.newPassword != values.confirmNewPassword) {
      setFieldError("confirmNewPassword", "Oops, your passwords don't match!");
    } else {
      // Make sure there are actually updates to send
      let updates = {};
      if (values.username != userData.username) {
        updates.username = values.username;
      }
      if (values.newPassword) {
        updates.password = values.newPassword;
      }
      if (updates != {}) {
        // Put loading symbol on submit button
        setUpdating(true);

        try {
          // Send updates to API
          const response = await fetch("/api/update-profile", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              userId: token,
              updates: updates
            })
          });

          // Handle response from API
          if (response.status === 200) {
            // Update props with new user data
            delete updates.password;
            Object.assign(userData, updates);

            resetForm({
              values: {
                username: userData.username,
                newPassword: "",
                confirmNewPassword: ""
              }
            });
            setUpdated(true);
            setUpdating(false);
          } else if (response.status === 409) {
            setFieldError("username", "That username is already taken.");
            setUpdating(false);
          } else if (response.status === 401) {
            return logout();
          } else if (response.status === 403) {
            setFieldError(
              "username",
              "Changes to the demo account are prohibited."
            );
          } else {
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
          setUpdateNetworkErrors(true);
        }

        setUpdating(false);
      }
    }
  };

  const toggleDeleteModal = () => {
    setDeleteModal(!deleteModal);
    setTimeout(setDeleteNetworkErrors, 1000, false); // Wait for modal animation to finish
    setTimeout(setDeleteProhibited, 1000, false);
  };

  const closeModalBtn = (
    <button className="close" onClick={toggleDeleteModal} disabled={deleting}>
      &times;
    </button>
  );

  const deleteAccount = async () => {
    setDeleting(true);

    try {
      const response = await fetch("/api/delete-account", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: token })
      });

      if (response.status === 200 || response.status === 401) {
        return logout();
      } else if (response.status === 403) {
        setDeleteProhibited(true);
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
      setDeleteNetworkErrors(true);
    }

    setDeleting(false);
  };

  return (
    <Layout reactive={reactive} pageTitle="Settings">
      <div className="content">
        <Container fluid>
          <Card className="card-user">
            <CardHeader>
              <CardTitle tag="h5">Add a Page</CardTitle>
            </CardHeader>
            <CardBody>
                  <Form noValidate >
                    <Row>
                      <Col className="pr-1" md="6">
                        <FormGroup>
                          <label>Title</label>
                          <Input
                            defaultValue=""
                            placeholder="Name"
                            type="text"
                          />
                        </FormGroup>
                      </Col>
                      <Col className="pl-1" md="6">
                        <FormGroup>
                          <label>url</label>
                          <Input
                            defaultValue=""
                            placeholder="url"
                            type="text"
                          />
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col md="12">
                        <FormGroup>
                          <label>Meta Description</label>
                          <Input
                            defaultValue=""
                            placeholder="This company is.."
                            type="text"

                          />
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col md="12">
                        <FormGroup>
                          <label>HTML Content</label>
                          {editor ? (<Editor
                            toolbarClassName="toolbarClassName"
                            wrapperClassName="wrapperClassName border rounded p-3"
                            editorClassName="editorClassName my-1"
                          />) : null}

                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col md="12">
                        <FormGroup>
                          <label for="screen1"><p>Thumbnail</p>
                          <Button>Select File</Button>
                          </label>
                          <Input type="file" name="screen1" id="screen1" />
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
                          Add Page
                        </Button>
                      </div>
                    </Row>
                  </Form>
            </CardBody>
          </Card>
        </Container>
      </div>
    </Layout>
  );
}

// Get profile data for form
/*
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
*/
export default withAuthSync(Settings);
