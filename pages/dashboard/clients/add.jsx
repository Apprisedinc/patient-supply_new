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
import { useRouter, Router } from "next/router";

import Layout from "../../../components/Admin/layout";
import { login, withAuthSync, logout } from "../../../utils/auth";

class Thumb extends React.Component {
  state = {
    loading: false,
    thumb: undefined,
  };

  componentWillReceiveProps(nextProps) {
    if (!nextProps.file) { return; }

    this.setState({ loading: true }, () => {
      let reader = new FileReader();

      reader.onloadend = () => {
        this.setState({ loading: false, thumb: reader.result });
      };

      reader.readAsDataURL(nextProps.file);
    });
  }

  render() {
    const { file } = this.props;
    const { loading, thumb } = this.state;

    if (!file) { return null; }

    if (loading) { return <p>loading...</p>; }

    return (<img src={thumb}
      alt={file.name}
      className="img-thumbnail mt-2"
      height={200}
      width={200} />);
  }
}

function Settings({ token, userData, reactive }) {
  const [loading, setLoading] = useState(false);
  const [networkErrors, setNetworkErrors] = useState(false);

  const submitProfileUpdates = async (values, { resetForm, setFieldError }) => {
    // Remove `profile updated` or `network errors` if there
    setUpdated(false);
    setUpdateNetworkErrors(false);

    // Make sure password fields match
    if (values.newPassword != values.confirmNewPassword) {
      setFieldError("confirmNewPassword", "Oops, passwords don't match!");
    } else {
      // Make sure there are actually updates to send
      let updates = {};
      if (values.username != userData.username) {
        updates.username = values.username;
      }
      if (values.name != userData.name) {
        updates.name = values.name;
      }
      if (values.newPassword) {
        updates.password = values.newPassword;
      }
      if (values.file) {
        var uplFiles = await fileUpload(values.file);
        updates.image = uplFiles.file.path;
      }
      if (updates != {}) {
        // Put loading symbol on submit button
        postUpdates(updates);
      }
    }
  };
  const addClient = async (values, { setFieldError }) => {
    setNetworkErrors(false);

      setLoading(true);

      if (values.password != values.retypePassword) {
        setFieldError(
          "retypePassword",
          "Oops, your passwords don't match!"
        );
      } else {
        setLoading(true);

        try {
          const response = await fetch("/api/register", {
            credentials: "include",
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values)
          });
          if (response.status === 200) {
            const { token } = await response.json();
            login({ token }, false);
          } else if (response.status === 409) {
            setFieldError("username", "That username is already taken.");
          } else {
            console.log("Registration failed.");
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
      }

      setLoading(false);

  }

  const postUpdates = async (updates) => {
    setUpdating(true);

    try {
      // Send updates to API
      const response = await fetch("/api/update-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json", authorization: JSON.stringify({ token }) },
        body: JSON.stringify({
          userId: userData._id,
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
            name: userData.name,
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
              <CardTitle tag="h5">Edit profile</CardTitle>
            </CardHeader>
            <CardBody>
              <Formik
                initialValues={{ username: "",  name: "",  password: "", retypePassword: "" }}
                validationSchema={Yup.object({
                  username: Yup.string()
                    .matches(
                      /^\w+$/,
                      "Usernames can only consist of letters, numbers, and underscores."
                    )
                    .required("You need a username."),
                  name: Yup.string().required("You need a name."),
                  password: Yup.string().required("You need a password."),
                  retypePassword: Yup.string().required("repeat the password."),
                })}
                onSubmit={addClient}
              >
                {formik => (
                  <Form noValidate onSubmit={formik.handleSubmit}>
                    <FormGroup>
                      <Label for="username">Username</Label>
                      <InputGroup className="mb-0">
                        <InputGroupAddon addonType="prepend">
                          <InputGroupText id="at-sign">@</InputGroupText>
                        </InputGroupAddon>
                        <Input
                          name="username"
                          id="username"
                          aria-describedby="at-sign"
                          type="text"
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          value={formik.values.username}
                          invalid={formik.touched.username && !!formik.errors.username}
                        />
                        <FormFeedback>{formik.errors.username}</FormFeedback>
                      </InputGroup>
                      <FormText color="muted">You can change this later.</FormText>
                    </FormGroup>
                    <FormGroup>
                      <Label for="name">Name</Label>
                      <InputGroup className="mb-0">
                        <Input
                          name="name"
                          id="name"
                          type="text"
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          value={formik.values.name}
                          invalid={formik.touched.name && !!formik.errors.name}
                        />
                        <FormFeedback>{formik.errors.name}</FormFeedback>
                      </InputGroup>
                    </FormGroup>

                    <FormGroup>
                      <Label for="password">Password</Label>
                      <Input
                        name="password"
                        id="password"
                        type="password"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.password}
                        invalid={formik.touched.password && !!formik.errors.password}
                      />
                      <FormFeedback>{formik.errors.password}</FormFeedback>
                    </FormGroup>

                    <FormGroup>
                      <Label for="retypePassword">Retype password</Label>
                      <Input
                        name="retypePassword"
                        id="retypePassword"
                        type="password"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.retypePassword}
                        invalid={
                          formik.touched.retypePassword &&
                          formik.values.retypePassword != formik.values.password
                        }
                      />
                      <FormFeedback>
                        {formik.errors.retypePassword ||
                          "Oops, your passwords don't match!"}
                      </FormFeedback>
                    </FormGroup>
                    <Row>
                      <div className="update mx-auto">
                        <Button
                          className="btn-round"
                          color="primary"
                          type="submit"
                          disabled={loading}
                        >
                        {loading ? <Spinner size="sm" /> : "Add Client"}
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
  const { token, reactive } = nextCookie(ctx);
  if(reactive == "false" || reactive == false) {
    console.log('not reactive');
    return logout();
  }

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
