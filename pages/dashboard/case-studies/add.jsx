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

function Settings({ token, userData, reactive }) {
  const [loading, setLoading] = useState(false);
  const [networkErrors, setNetworkErrors] = useState(false);

  const addCase = async (values, { setFieldError, setSubmitting }) => {
    setNetworkErrors(false);
    console.log("Form submitted with values:", values);
    console.log("Form errors:", Object.keys(values).filter(key => !values[key] && key === 'title' || key === 'url'));

       setLoading(true);

      var uplValues = values;

      // Handle video1 - upload new file or set to empty if cleared
      if(values.video1 && values.video1 instanceof File) {
        var uplFiles = await fileUpload(values.video1);
        uplValues.video1 = uplFiles.file.path;
      } else if(values.video1 === "" || values.video1 === null) {
        uplValues.video1 = "";
      }
      // Handle video2 - upload new file or set to empty if cleared
      if(values.video2 && values.video2 instanceof File) {
        var uplFiles = await fileUpload(values.video2);
        uplValues.video2 = uplFiles.file.path;
      } else if(values.video2 === "" || values.video2 === null) {
        uplValues.video2 = "";
      }
      // Handle videoimg - upload new file or set to empty if cleared
      if(values.videoimg && values.videoimg instanceof File) {
        var uplFiles = await fileUpload(values.videoimg);
        uplValues.videoimg = uplFiles.file.path;
      } else if(values.videoimg === "" || values.videoimg === null) {
        uplValues.videoimg = "";
      }
      if(values.screen1 && values.screen1 instanceof File) {
        var uplFiles = await fileUpload(values.screen1);
        uplValues.screen1 = uplFiles.file.path;
      }
      if(values.screen2 && values.screen2 instanceof File) {
        var uplFiles = await fileUpload(values.screen2);
        uplValues.screen2 = uplFiles.file.path;
      }

      if(values.screen3 && values.screen3 instanceof File) {
        var uplFiles = await fileUpload(values.screen3);
        uplValues.screen3 = uplFiles.file.path;
      }

      if(values.screen4 && values.screen4 instanceof File) {
        var uplFiles = await fileUpload(values.screen4);
        uplValues.screen4 = uplFiles.file.path;
      }

      if(values.logo && values.logo instanceof File) {
        var uplFiles = await fileUpload(values.logo);
        uplValues.logo = uplFiles.file.path;
      }

      if(values.logowhite && values.logowhite instanceof File) {
        var uplFiles = await fileUpload(values.logowhite);
        uplValues.logowhite = uplFiles.file.path;
      }

      if(values.bgimg && values.bgimg instanceof File) {
        var uplFiles = await fileUpload(values.bgimg);
        uplValues.bgimg = uplFiles.file.path;
      }

      if(values.fullpagedesktop && values.fullpagedesktop instanceof File) {
        var uplFiles = await fileUpload(values.fullpagedesktop);
        // Normalize path - remove ./ prefix if present, ensure forward slashes
        var path = uplFiles.file.path.replace(/^\.\//, '').replace(/\\/g, '/');
        uplValues.fullpagedesktop = path;
      }
      
      if(values.fullpagemobile && values.fullpagemobile instanceof File) {
        var uplFiles = await fileUpload(values.fullpagemobile);
        // Normalize path - remove ./ prefix if present, ensure forward slashes
        var path = uplFiles.file.path.replace(/^\.\//, '').replace(/\\/g, '/');
        uplValues.fullpagemobile = path;
      }
      if(values.clientphoto && values.clientphoto instanceof File) {
        var uplFiles = await fileUpload(values.clientphoto);
        uplValues.clientphoto = uplFiles.file.path;
      }

      try {
        const response = await fetch("/api/cs/add", {
          method: "POST",
          headers: { "Content-Type": "application/json", authorization: JSON.stringify({ token }) },
          body: JSON.stringify(uplValues)
        });
        const responseText = await response.text();
        let responseData;
        try {
          responseData = JSON.parse(responseText);
        } catch (e) {
          responseData = { message: responseText || response.statusText };
        }
        
        console.log("API Response:", response.status, responseData);
        
        if (response.status === 200) {
          setLoading(false);
          Router.push("/dashboard/case-studies");
        } else if (response.status === 409) {
          setFieldError("url", "That url is already taken.");
          setLoading(false);
        } else {
          console.error("Adding failed. Status:", response.status);
          console.error("Response:", responseData);
          throw new Error(responseData.message || response.statusText || "Failed to add case study");
        }
      } catch (err) {
        console.error(
          "You have an error in your code or there are network issues.",
          err
        );
        console.error("Error details:", err.message, err.stack);
        setNetworkErrors(true);
        alert("Failed to add case study: " + err.message + "\n\nCheck the browser console (F12) for more details.");
      } finally {
        setLoading(false);
        setSubmitting(false);
      }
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
        <Container fluid>
          <Card className="card-user">
            <CardHeader>
              <CardTitle tag="h5">Add a Case Study</CardTitle>
            </CardHeader>
            <CardBody>
            <Formik
              initialValues={{
              }}
              validationSchema={Yup.object({
                url: Yup.string()
                  .matches(
                    /[A-Za-z0-9\-\_]+$/,
                    "urls can only consist of letters, numbers, slashes and underscores."
                  ).required("You need a url."),
                title: Yup.string().required("You need a Title."),
              })}
              onSubmit={addCase}
            >
              {formik => (
                <Form noValidate onSubmit={formik.handleSubmit}>
                    <Row>
                      <Col className="" md="6">
                        <FormGroup>
                          <label className="h6 text-dark">Title <span className="text-danger">*</span></label>
                          <Input
                            name="title"
                            id="title"
                            type="text"
                            placeholder="Enter case study title"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.title || ""}
                            invalid={formik.touched.title && !!formik.errors.title}
                          />
                          <FormFeedback>{formik.errors.title}</FormFeedback>
                          {formik.touched.title && formik.errors.title && (
                            <small className="text-danger">{formik.errors.title}</small>
                          )}
                        </FormGroup>
                      </Col>
                      <Col className="" md="6">
                        <FormGroup>
                          <label className="h6 text-dark">Url <span className="text-danger">*</span></label>
                          <Input
                            name="url"
                            id="url"
                            type="text"
                            placeholder="case-study-url (letters, numbers, dashes, underscores only)"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.url || ""}
                            invalid={formik.touched.url && !!formik.errors.url}
                          />
                          <FormFeedback>{formik.errors.url}</FormFeedback>
                          {formik.touched.url && formik.errors.url && (
                            <small className="text-danger">{formik.errors.url}</small>
                          )}
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col md="12">
                        <FormGroup>
                          <label className="h6 text-dark">Short Description</label>
                          <Input
                            name="shortdesc"
                            id="shortdesc"
                            type="text"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.shortdesc}
                            invalid={formik.touched.shortdesc && !!formik.errors.shortdesc}
                          />
                          <FormFeedback>{formik.errors.shortdesc}</FormFeedback>

                        </FormGroup>
                      </Col>
                    </Row>
                  <Row>
                      <Col md="12">
                        <FormGroup>
                          <label className="h6 text-dark">Long Description</label>
                          <Input
                            name="longdesc"
                            id="longdesc"
                            type="textarea"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.longdesc}
                            invalid={formik.touched.longdesc && !!formik.errors.longdesc}
                          />
                          <FormFeedback>{formik.errors.longdesc}</FormFeedback>
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col className="text-center mt-4 mb-2" md="12">
                          <div className="h2">Problem & Solution:</div>
                      </Col>
                      <Col md="6">
                        <FormGroup>
                          <label className="h6 text-dark" for="problem">Problem</label>
                          <Input
                            name="problem"
                            id="problem"
                            type="textarea"
                            placeholder="Their problem was"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.problem}
                            invalid={formik.touched.problem && !!formik.errors.problem}
                          />
                          <FormFeedback>{formik.errors.problem}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col md="6">
                        <FormGroup>
                          <label className="h6 text-dark" for="solution">Solution</label>
                          <Input
                            name="solution"
                            id="solution"
                            type="textarea"
                            placeholder="Our Solution was"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.solution}
                            invalid={formik.touched.solution && !!formik.errors.solution}
                          />
                          <FormFeedback>{formik.errors.solution}</FormFeedback>

                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col className="text-center mt-4 mb-2" md="12">
                          <div className="h2">Services:</div>
                      </Col>
                      <Col className="" md="3">
                        <FormGroup>
                          <label className="h6 text-dark" for="service1">Service 1</label>
                          <Input
                            name="service1"
                            id="service1"
                            type="text"
                            placeholder="New beautiful website..."
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.service1}
                            invalid={formik.touched.service1 && !!formik.errors.service1}
                          />
                          <FormFeedback>{formik.errors.service1}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col className="" md="3">
                        <FormGroup>
                          <label className="h6 text-dark" for="service2">Service 2</label>
                          <Input
                            name="service2"
                            id="service2"
                            type="text"
                            placeholder="New beautiful website..."
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.service2}
                            invalid={formik.touched.service2 && !!formik.errors.service2}
                          />
                          <FormFeedback>{formik.errors.service2}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col className="" md="3">
                        <FormGroup>
                          <label className="h6 text-dark" for="service3">Service 3</label>
                          <Input
                            name="service3"
                            id="service3"
                            type="text"
                            placeholder="New beautiful website..."
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.service3}
                            invalid={formik.touched.service3 && !!formik.errors.service3}
                          />
                          <FormFeedback>{formik.errors.service3}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col className="" md="3">
                        <FormGroup>
                          <label className="h6 text-dark" for="service4">Service 4</label>
                          <Input
                            name="service4"
                            id="service4"
                            type="text"
                            placeholder="New beautiful website..."
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.service4}
                            invalid={formik.touched.service4 && !!formik.errors.service4}
                          />
                          <FormFeedback>{formik.errors.service4}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col className="" md="3">
                        <FormGroup>
                          <label className="h6 text-dark" for="service5">Service 5</label>
                          <Input
                            name="service5"
                            id="service5"
                            type="text"
                            placeholder="New beautiful website..."
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.service5}
                            invalid={formik.touched.service5 && !!formik.errors.service5}
                          />
                          <FormFeedback>{formik.errors.service5}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col className="" md="3">
                        <FormGroup>
                          <label className="h6 text-dark" for="service6">Service 6</label>
                          <Input
                            name="service6"
                            id="service6"
                            type="text"
                            placeholder="New beautiful website..."
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.service6}
                            invalid={formik.touched.service6 && !!formik.errors.service6}
                          />
                          <FormFeedback>{formik.errors.service6}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col className="" md="3">
                        <FormGroup>
                          <label className="h6 text-dark" for="service7">Service 7</label>
                          <Input
                            name="service7"
                            id="service7"
                            type="text"
                            placeholder="New beautiful website..."
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.service7}
                            invalid={formik.touched.service7 && !!formik.errors.service7}
                          />
                          <FormFeedback>{formik.errors.service7}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col className="" md="3">
                        <FormGroup>
                          <label className="h6 text-dark" for="service8">Service 8</label>
                          <Input
                            name="service8"
                            id="service8"
                            type="text"
                            placeholder="New beautiful website..."
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.service8}
                            invalid={formik.touched.service8 && !!formik.errors.service8}
                          />
                          <FormFeedback>{formik.errors.service8}</FormFeedback>
                        </FormGroup>
                      </Col>
                    </Row>
                
                    <Row id="logos">
                      <Col className="text-center mt-4 mb-2" md="12">
                          <div className="h2">Logos & Background:</div>
                      </Col>
                      <Col md="4" >
                        <FormGroup className="">

                          <label className="h6 text-dark" for="logo">
                          <p>Logo</p>
                          <Thumb file={formik.values.logo} />
                          </label>
                          <Input id="logo" name="logo" type="file" onChange={(event) => {
                            formik.setFieldValue("logo", event.currentTarget.files[0]);
                          }} />
                          <FormFeedback>{formik.errors.logo}</FormFeedback>

                        </FormGroup>

                      </Col>
                      <Col md="4">
                        <FormGroup className="">

                          <label className="h6 text-dark" for="logowhite">
                          <p>Logo White</p>
                          <Thumb file={formik.values.logowhite} />
                          </label>
                          <Input id="logowhite" name="logowhite" type="file" onChange={(event) => {
                            formik.setFieldValue("logowhite", event.currentTarget.files[0]);
                          }} />
                          <FormFeedback>{formik.errors.logowhite}</FormFeedback>

                        </FormGroup>

                      </Col>
                      <Col md="4">
                        <FormGroup>

                          <label className="h6 text-dark" for="bgimg">
                          <p>Portfolio page background img (jpg)</p>
                          <Thumb file={formik.values.bgimg} />
                          </label>
                          <Input id="bgimg" name="bgimg" type="file" onChange={(event) => {
                            formik.setFieldValue("bgimg", event.currentTarget.files[0]);
                          }} />
                          <FormFeedback>{formik.errors.bgimg}</FormFeedback>

                        </FormGroup>

                      </Col>


                    </Row>

                    <Row>
                      <Col className="text-center mt-4 mb-2" md="12">
                          <div className="h2">Stats:</div>
                      </Col>
                      <Col className="" md="2">
                        <FormGroup>
                          <label className="h6 text-dark" for="icon1">Stat 1 Icon</label>
                          <Input
                            name="icon1"
                            id="icon1"
                            type="select"
                            placeholder="mdi-arrow"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.icon1}
                            invalid={formik.touched.icon1 && !!formik.errors.icon1}
                          >
                              <option value="mdi mdi-trending-up">Arrow Trending Up</option>
                              <option value="mdi mdi-trending-down">Arrow Trending Down</option>
                              <option value="mdi mdi-call-made">Arrow Up Right</option>
                              <option value="mdi mdi-cash-usd-outline">$ sign</option>
                          </Input>
                          <FormFeedback>{formik.errors.icon1}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col className="" md="2">
                        <FormGroup>
                          <label className="h6 text-dark" for="number1">Stat 1 Number</label>
                          <Input
                            name="number1"
                            id="number1"
                            type="text"
                            placeholder="100"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.number1}
                            invalid={formik.touched.number1 && !!formik.errors.number1}
                          />
                          <FormFeedback>{formik.errors.number1}</FormFeedback>

                        </FormGroup>
                      </Col>
                      <Col className="" md="2">
                        <FormGroup>
                          <label className="h6 text-dark" for="symbol1">Stat 1 Symbol</label>
                          <Input
                            name="symbol1"
                            id="symbol1"
                            type="text"
                            placeholder="%"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.symbol1}
                            invalid={formik.touched.symbol1 && !!formik.errors.symbol1}
                          />
                          <FormFeedback>{formik.errors.symbol1}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col className="" md="3">
                        <FormGroup>
                          <label className="h6 text-dark">Stat 1 Blue Text</label>
                          <Input
                            name="bluetext1"
                            id="bluetext1"
                            type="text"
                            placeholder="Increase"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.bluetext1}
                            invalid={formik.touched.bluetext1 && !!formik.errors.bluetext1}
                          />
                          <FormFeedback>{formik.errors.bluetext1}</FormFeedback>

                        </FormGroup>
                      </Col>
                      <Col className="" md="3">
                        <FormGroup>
                          <label className="h6 text-dark">Stat 1 Text</label>
                          <Input
                            name="text1"
                            id="text1"
                            type="text"
                            placeholder="in Lead Acquisition"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.text1}
                            invalid={formik.touched.text1 && !!formik.errors.text1}
                          />
                          <FormFeedback>{formik.errors.text1}</FormFeedback>

                        </FormGroup>
                      </Col>
                      <Col className="" md="2">
                        <FormGroup>
                          <label className="h6 text-dark" for="icon2">Stat 2 Icon</label>
                          <Input
                            name="icon2"
                            id="icon2"
                            type="select"
                            placeholder="mdi-arrow"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.icon2}
                            invalid={formik.touched.icon2 && !!formik.errors.icon2}
                          >
                              <option value="mdi mdi-trending-up">Arrow Trending Up</option>
                              <option value="mdi mdi-trending-down">Arrow Trending Down</option>
                              <option value="mdi mdi-call-made">Arrow Up Right</option>
                              <option value="mdi mdi-cash-usd-outline">$ sign</option>
                          </Input>
                          <FormFeedback>{formik.errors.icon2}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col className="" md="2">
                        <FormGroup>
                          <label className="h6 text-dark" for="number2">Stat 2 Number</label>
                          <Input
                            name="number2"
                            id="number2"
                            type="text"
                            placeholder="100"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.number2}
                            invalid={formik.touched.number2 && !!formik.errors.number2}
                          />
                          <FormFeedback>{formik.errors.number2}</FormFeedback>

                        </FormGroup>
                      </Col>
                      <Col className="" md="2">
                        <FormGroup>
                          <label className="h6 text-dark" for="symbol2">Stat 2 Symbol</label>
                          <Input
                            name="symbol2"
                            id="symbol2"
                            type="text"
                            placeholder="%"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.symbol2}
                            invalid={formik.touched.symbol2 && !!formik.errors.symbol2}
                          />
                          <FormFeedback>{formik.errors.symbol2}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col className="" md="3">
                        <FormGroup>
                          <label className="h6 text-dark">Stat 2 Blue Text</label>
                          <Input
                            name="bluetext2"
                            id="bluetext2"
                            type="text"
                            placeholder="Increase"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.bluetext2}
                            invalid={formik.touched.bluetext2 && !!formik.errors.bluetext2}
                          />
                          <FormFeedback>{formik.errors.bluetext2}</FormFeedback>

                        </FormGroup>
                      </Col>
                      <Col className="" md="3">
                        <FormGroup>
                          <label className="h6 text-dark">Stat 2 Text</label>
                          <Input
                            name="text2"
                            id="text2"
                            type="text"
                            placeholder="in Lead Acquisition"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.text2}
                            invalid={formik.touched.text2 && !!formik.errors.text2}
                          />
                          <FormFeedback>{formik.errors.text2}</FormFeedback>

                        </FormGroup>
                      </Col>
                      <Col className="" md="2">
                        <FormGroup>
                          <label className="h6 text-dark" for="icon3">Stat 3 Icon</label>
                          <Input
                            name="icon3"
                            id="icon3"
                            type="select"
                            placeholder="mdi-arrow"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.icon3}
                            invalid={formik.touched.icon3 && !!formik.errors.icon3}
                          >
                              <option value="mdi mdi-trending-up">Arrow Trending Up</option>
                              <option value="mdi mdi-trending-down">Arrow Trending Down</option>
                              <option value="mdi mdi-call-made">Arrow Up Right</option>
                              <option value="mdi mdi-cash-usd-outline">$ sign</option>
                          </Input>
                          <FormFeedback>{formik.errors.icon2}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col className="" md="2">
                        <FormGroup>
                          <label className="h6 text-dark" for="number3">Stat 3 Number</label>
                          <Input
                            name="number3"
                            id="number3"
                            type="text"
                            placeholder="100"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.number3}
                            invalid={formik.touched.number3 && !!formik.errors.number3}
                          />
                          <FormFeedback>{formik.errors.number3}</FormFeedback>

                        </FormGroup>
                      </Col>
                      <Col className="" md="2">
                        <FormGroup>
                          <label className="h6 text-dark" for="symbol3">Stat 3 Symbol</label>
                          <Input
                            name="symbol3"
                            id="symbol3"
                            type="text"
                            placeholder="%"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.symbol3}
                            invalid={formik.touched.symbol3 && !!formik.errors.symbol3}
                          />
                          <FormFeedback>{formik.errors.symbol3}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col className="" md="3">
                        <FormGroup>
                          <label className="h6 text-dark">Stat 3 Blue Text</label>
                          <Input
                            name="bluetext3"
                            id="bluetext3"
                            type="text"
                            placeholder="Increase"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.bluetext3}
                            invalid={formik.touched.bluetext3 && !!formik.errors.bluetext3}
                          />
                          <FormFeedback>{formik.errors.bluetext3}</FormFeedback>

                        </FormGroup>
                      </Col>
                      <Col className="" md="3">
                        <FormGroup>
                          <label className="h6 text-dark">Stat 3 Text</label>
                          <Input
                            name="text3"
                            id="text3"
                            type="text"
                            placeholder="in Lead Acquisition"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.text3}
                            invalid={formik.touched.text3 && !!formik.errors.text3}
                          />
                          <FormFeedback>{formik.errors.text3}</FormFeedback>

                        </FormGroup>
                      </Col>

                    </Row>

                       <Row>
                      <Col className="text-center mt-4 mb-2" md="12">
                          <div className="h2">Video (Optional):</div>
                          <p className="text-muted">If you have a video, upload it below. If not, skip to "Full-page Screenshots" section - your desktop and mobile images will automatically be placed in laptop and phone containers.</p>
                      </Col>

                      <Col md="4">
                        <FormGroup>

                          <label className="h6 text-dark" for="screen1">
                          <p>Video (mp4)</p>
                          {formik.values.video1 && (
                            <div className="mb-2">
                              <ThumbVid file={formik.values.video1} />
                              <Button 
                                color="danger" 
                                size="sm" 
                                className="mt-2"
                                onClick={(e) => {
                                  e.preventDefault();
                                  formik.setFieldValue("video1", "");
                                  // Clear the file input
                                  const fileInput = document.getElementById("video1");
                                  if (fileInput) fileInput.value = "";
                                }}
                              >
                                <i className="fa fa-times"></i> Remove Video
                              </Button>
                            </div>
                          )}
                          </label>
                          <Input id="video1" name="video1" type="file" accept="video/mp4" onChange={(event) => {
                            formik.setFieldValue("video1", event.currentTarget.files[0]);
                          }} />
                          <FormFeedback>{formik.errors.video1}</FormFeedback>

                        </FormGroup>

                      </Col>
                      <Col md="4">
                        <FormGroup>

                          <label className="h6 text-dark" for="screen1">
                          <p>Video (webm)</p>
                          {formik.values.video2 && (
                            <div className="mb-2">
                              <ThumbVid file={formik.values.video2} />
                              <Button 
                                color="danger" 
                                size="sm" 
                                className="mt-2"
                                onClick={(e) => {
                                  e.preventDefault();
                                  formik.setFieldValue("video2", "");
                                  // Clear the file input
                                  const fileInput = document.getElementById("video2");
                                  if (fileInput) fileInput.value = "";
                                }}
                              >
                                <i className="fa fa-times"></i> Remove Video
                              </Button>
                            </div>
                          )}
                          </label>
                          <Input id="video2" name="video2" type="file" accept="video/webm" onChange={(event) => {
                            formik.setFieldValue("video2", event.currentTarget.files[0]);
                          }} />
                          <FormFeedback>{formik.errors.video2}</FormFeedback>

                        </FormGroup>

                      </Col>
                      <Col md="4">
                        <FormGroup>

                          <label className="h6 text-dark" for="videoimg">
                          <p>Video thumbnail (jpg)</p>
                          {formik.values.videoimg && (
                            <div className="mb-2">
                              <Thumb file={formik.values.videoimg} />
                              <Button 
                                color="danger" 
                                size="sm" 
                                className="mt-2"
                                onClick={(e) => {
                                  e.preventDefault();
                                  formik.setFieldValue("videoimg", "");
                                  // Clear the file input
                                  const fileInput = document.getElementById("videoimg");
                                  if (fileInput) fileInput.value = "";
                                }}
                              >
                                <i className="fa fa-times"></i> Remove Thumbnail
                              </Button>
                            </div>
                          )}
                          </label>
                          <Input id="videoimg" name="videoimg" type="file" accept="image/*" onChange={(event) => {
                            formik.setFieldValue("videoimg", event.currentTarget.files[0]);
                          }} />
                          <FormFeedback>{formik.errors.videoimg}</FormFeedback>

                        </FormGroup>

                      </Col>

                    </Row>
                    <Row>
                      <Col className="text-center mt-4 mb-2" md="12">
                          <div className="h2">Full-page Screenshots (If No Video):</div>
                          <p className="text-muted">Upload your desktop and mobile website screenshots. They will automatically be placed inside laptop and phone containers - no need to manually composite them!</p>
                          <p className="text-info"><strong>💡 Tip:</strong> Just upload the raw screenshots. The system will automatically frame them in the laptop and mobile phone displays.</p>
                      </Col>
                      <Col md="6">
                        <FormGroup>

                          <label className="h6 text-dark" for="fullpagedesktop">
                          <p>Desktop Screenshot (will appear in laptop frame)</p>
                          <Thumb file={formik.values.fullpagedesktop} />
                          </label>
                          <Input id="fullpagedesktop" name="fullpagedesktop" type="file" accept="image/*" onChange={(event) => {
                            formik.setFieldValue("fullpagedesktop", event.currentTarget.files[0]);
                          }} />
                          <FormFeedback>{formik.errors.fullpagedesktop}</FormFeedback>
                          <small className="text-muted">Upload a full-page desktop screenshot of your website</small>

                        </FormGroup>

                      </Col>
                      <Col md="6">
                        <FormGroup>

                          <label className="h6 text-dark" for="fullpagemobile">
                          <p>Mobile Screenshot (will appear in phone frame)</p>
                          <Thumb file={formik.values.fullpagemobile} />
                          </label>
                          <Input id="fullpagemobile" name="fullpagemobile" type="file" accept="image/*" onChange={(event) => {
                            formik.setFieldValue("fullpagemobile", event.currentTarget.files[0]);
                          }} />
                          <FormFeedback>{formik.errors.fullpagemobile}</FormFeedback>
                          <small className="text-muted">Upload a full-page mobile screenshot of your website</small>

                        </FormGroup>

                      </Col>

                    </Row>
                    <Row>
                      <Col className="text-center mt-4 mb-2" md="12">
                          <div className="h2">Screenshots:</div>
                          <p>(For inner portfolio page)</p>

                      </Col>

                      <Col md="3">
                        <FormGroup>

                          <label className="h6 text-dark" for="screen1">
                          <p>Screenshot 1 (800x600)</p>
                          <Thumb file={formik.values.screen1} />
                          </label>
                          <Input id="screen1" name="screen1" type="file" onChange={(event) => {
                            formik.setFieldValue("screen1", event.currentTarget.files[0]);
                          }} />
                          <FormFeedback>{formik.errors.screen1}</FormFeedback>

                        </FormGroup>

                      </Col>
                      <Col md="3">
                        <FormGroup>

                          <label className="h6 text-dark" for="screen2">
                          <p>Screenshot 2 (800x600)</p>
                          <Thumb file={formik.values.screen2} />
                          </label>
                          <Input id="screen2" name="screen2" type="file" onChange={(event) => {
                            formik.setFieldValue("screen2", event.currentTarget.files[0]);
                          }} />
                          <FormFeedback>{formik.errors.screen2}</FormFeedback>

                        </FormGroup>

                      </Col>
                      <Col md="3">
                        <FormGroup>

                          <label className="h6 text-dark" for="screen3">
                          <p>Screenshot 3 (800x600)</p>
                          <Thumb file={formik.values.screen3} />
                          </label>
                          <Input id="screen3" name="screen3" type="file" onChange={(event) => {
                            formik.setFieldValue("screen3", event.currentTarget.files[0]);
                          }} />
                          <FormFeedback>{formik.errors.screen3}</FormFeedback>

                        </FormGroup>

                      </Col>
                      <Col md="3">
                        <FormGroup>
                          <label className="h6 text-dark" for="screen4">
                          <p>Screenshot 4 (800x600)</p>
                          <Thumb file={formik.values.screen4} />
                          </label>
                          <Input id="screen4" name="screen4" type="file" onChange={(event) => {
                            formik.setFieldValue("screen4", event.currentTarget.files[0]);
                          }} />
                          <FormFeedback>{formik.errors.screen4}</FormFeedback>

                        </FormGroup>

                      </Col>
                    </Row>
                     <Row>
                      <Col className="text-center mt-4 mb-2" md="12">
                          <div className="h2">Client Info & Testimonial:</div>
                      </Col>

                      <Col md="12">
                        <FormGroup>
                          <label className="h6 text-dark" for="client">Client's Name</label>
                          <Input
                            name="client"
                            id="client"
                            type="text"
                            placeholder="John Smith"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.client}
                            invalid={formik.touched.client && !!formik.errors.client}
                          />
                          <FormFeedback>{formik.errors.client}</FormFeedback>

                        </FormGroup>
                      </Col>
                      <Col md="12">
                        <FormGroup>
                          <label className="h6 text-dark" for="clientposition">Client's Position</label>
                          <Input
                            name="clientposition"
                            id="clientposition"
                            type="text"
                            placeholder="CEO"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.clientposition}
                            invalid={formik.touched.clientposition && !!formik.errors.clientposition}
                          />
                          <FormFeedback>{formik.errors.clientposition}</FormFeedback>

                        </FormGroup>
                      </Col>
                      <Col md="12">
                        <FormGroup>

                          <label className="h6 text-dark" for="clientphoto">
                          <p>Client Photo</p>
                          <Thumb file={formik.values.clientphoto} />
                          </label>
                          <Input id="clientphoto" name="clientphoto" type="file" onChange={(event) => {
                            formik.setFieldValue("clientphoto", event.currentTarget.files[0]);
                          }} />
                          <FormFeedback>{formik.errors.clientphoto}</FormFeedback>

                        </FormGroup>

                      </Col>

                      <Col md="12">
                        <FormGroup>
                          <label className="h6 text-dark" for="feedback">Client's feedback</label>
                          <Input
                            name="feedback"
                            id="feedback"
                            type="textarea"
                            placeholder="New beautiful website..."
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.feedback}
                            invalid={formik.touched.feedback && !!formik.errors.feedback}
                          />
                          <FormFeedback>{formik.errors.feedback}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col md="12">
                        <FormGroup>
                          <label className="h6 text-dark" for="location">Location</label>
                          <Input
                            name="location"
                            id="location"
                            type="text"
                            placeholder="Buffalo, NY"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.location}
                            invalid={formik.touched.location && !!formik.errors.location}
                          />
                          <FormFeedback>{formik.errors.location}</FormFeedback>

                        </FormGroup>
                      </Col>
                      <Col md="12">
                        <FormGroup>
                          <label className="h6 text-dark" for="website">Website</label>
                          <Input
                            name="website"
                            id="website"
                            type="text"
                            placeholder="https://site.com"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.website}
                            invalid={formik.touched.website && !!formik.errors.website}
                          />
                          <FormFeedback>{formik.errors.website}</FormFeedback>

                        </FormGroup>
                      </Col>
                      <Col md="12">
                        <FormGroup check>
                          <Label check>
                            <Input
                              type="checkbox"
                              name="useCustomReadMoreLink"
                              id="useCustomReadMoreLink"
                              checked={formik.values.useCustomReadMoreLink || false}
                              onChange={(e) => {
                                formik.setFieldValue("useCustomReadMoreLink", e.target.checked);
                              }}
                            />{' '}
                            Use custom URL for "Read More" button (instead of portfolio detail page)
                          </Label>
                        </FormGroup>
                      </Col>
                      {formik.values.useCustomReadMoreLink && (
                        <Col md="12">
                          <FormGroup>
                            <label className="h6 text-dark" for="customReadMoreUrl">Custom "Read More" URL</label>
                            <Input
                              name="customReadMoreUrl"
                              id="customReadMoreUrl"
                              type="text"
                              placeholder="https://example.com or /custom-page"
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                              value={formik.values.customReadMoreUrl || ""}
                              invalid={formik.touched.customReadMoreUrl && !!formik.errors.customReadMoreUrl}
                            />
                            <FormFeedback>{formik.errors.customReadMoreUrl}</FormFeedback>
                            <FormText>This URL will be used for the "Read More" button when the checkbox above is checked.</FormText>
                          </FormGroup>
                        </Col>
                      )}
                      <Col md="12">
                        <FormGroup>
                          <label className="h6 text-dark" for="category">Category</label>
                          <Input
                            name="category"
                            id="category"
                            type="text"
                            placeholder="Web Development, SEO"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.category}
                            invalid={formik.touched.category && !!formik.errors.category}
                          />
                          <FormFeedback>{formik.errors.category}</FormFeedback>

                        </FormGroup>
                      </Col>
                                            

                    </Row>
                    {networkErrors && (
                      <Row>
                        <Col md="12">
                          <div className="alert alert-danger">
                            <strong>Error:</strong> Failed to add case study. Please check the console for details and try again.
                          </div>
                        </Col>
                      </Row>
                    )}
                    <Row>
                      <div className="update ml-auto mr-auto">
                        <Button
                          className="btn-round"
                          color="primary"
                          type="submit"
                          disabled={loading}
                        >
                          {loading ? (
                            <>
                              <Spinner size="sm" className="mr-2" />
                              Adding...
                            </>
                          ) : (
                            "Add Case Study"
                          )}
                        </Button>
                      </div>
                    </Row>
                    {Object.keys(formik.errors).length > 0 && (
                      <Row>
                        <Col md="12" className="mt-3">
                          <div className="alert alert-warning">
                            <strong>Please fix the following errors:</strong>
                            <ul className="mb-0 mt-2">
                              {Object.entries(formik.errors).map(([field, error]) => (
                                <li key={field}>{field}: {error}</li>
                              ))}
                            </ul>
                          </div>
                        </Col>
                      </Row>
                    )}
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
