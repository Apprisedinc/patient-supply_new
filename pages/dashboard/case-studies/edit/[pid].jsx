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
import Router from "next/router";
import Link from "next/link";

import Layout from "../../../../components/Admin/layout";
import Thumb from "../../../../components/Admin/thumb";
import ThumbVid from "../../../../components/Admin/thumbvid";
import { login, withAuthSync, logout } from "../../../../utils/auth";

function Settings({ token, reactive, caseData }) {
  const [loading, setLoading] = useState(false);
  const [networkErrors, setNetworkErrors] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteNetworkErrors, setDeleteNetworkErrors] = useState(false);
  const [deleteProhibited, setDeleteProhibited] = useState(false);

  // Show loading if no case data
  if (!caseData || !caseData._id) {
    return (
      <Layout reactive={reactive} pageTitle="Settings">
        <div className="content">
          <Container fluid>
            <Card className="card-user">
              <CardBody>
                <div className="text-center">
                  <Spinner color="primary" />
                  <p className="mt-3">Loading case study...</p>
                </div>
              </CardBody>
            </Card>
          </Container>
        </div>
      </Layout>
    );
  }

  const editCase = async (values, { setFieldError }) => {
    setNetworkErrors(false);

      setLoading(true);

      var uplValues = values;

      // Handle video1 - upload new file, keep existing, or clear if empty string
      if(values.video1 && values.video1 instanceof File) {
        var uplFiles = await fileUpload(values.video1);
        uplValues.video1 = uplFiles.file.path;
      } else if(values.video1 === "" || values.video1 === null) {
        uplValues.video1 = "";
      }
      // Handle video2 - upload new file, keep existing, or clear if empty string
      if(values.video2 && values.video2 instanceof File) {
        var uplFiles = await fileUpload(values.video2);
        uplValues.video2 = uplFiles.file.path;
      } else if(values.video2 === "" || values.video2 === null) {
        uplValues.video2 = "";
      }
      // Handle videoimg - upload new file, keep existing, or clear if empty string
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
      
      // Handle fullpagedesktop - upload new file or keep existing
      if(values.fullpagedesktop && values.fullpagedesktop instanceof File) {
        try {
          var uplFiles = await fileUpload(values.fullpagedesktop);
          console.log("Desktop upload result:", uplFiles); // Debug log
          if (uplFiles && uplFiles.file && uplFiles.file.path) {
            // Use the path directly from upload API (already normalized)
            var imagePath = uplFiles.file.path;
            // Ensure forward slashes
            imagePath = imagePath.replace(/\\/g, '/');
            // Ensure it doesn't start with ./
            imagePath = imagePath.replace(/^\.\//, '');
            uplValues.fullpagedesktop = imagePath;
            // If no mobile image uploaded, use desktop image for mobile too
            if (!values.fullpagemobile || !(values.fullpagemobile instanceof File)) {
              uplValues.fullpagemobile = imagePath;
            }
            console.log("Desktop path saved as:", imagePath); // Debug log
          } else {
            console.error("Desktop upload failed - invalid response:", uplFiles);
            alert("Error uploading desktop image. Please try again.");
          }
        } catch (err) {
          console.error("Desktop upload error:", err);
          alert("Error uploading desktop image: " + err.message);
        }
      } else if (!values.fullpagemobile && values.fullpagedesktop) {
        // If desktop exists but mobile doesn't, use desktop for mobile
        uplValues.fullpagemobile = values.fullpagedesktop;
      } else if (values.fullpagedesktop && typeof values.fullpagedesktop === 'string') {
        // Keep existing path if it's a string (not a File)
        uplValues.fullpagedesktop = values.fullpagedesktop;
      }
      // If not a File and not empty, keep existing value (already in uplValues from values)
      
      // Handle fullpagemobile - upload new file or keep existing
      if(values.fullpagemobile && values.fullpagemobile instanceof File) {
        try {
          var uplFiles = await fileUpload(values.fullpagemobile);
          console.log("Mobile upload result:", uplFiles); // Debug log
          if (uplFiles && uplFiles.file && uplFiles.file.path) {
            // Use the path directly from upload API (already normalized)
            var imagePath = uplFiles.file.path;
            // Ensure forward slashes
            imagePath = imagePath.replace(/\\/g, '/');
            // Ensure it doesn't start with ./
            imagePath = imagePath.replace(/^\.\//, '');
            uplValues.fullpagemobile = imagePath;
            console.log("Mobile path saved as:", imagePath); // Debug log
          } else {
            console.error("Mobile upload failed - invalid response:", uplFiles);
            alert("Error uploading mobile image. Please try again.");
          }
        } catch (err) {
          console.error("Mobile upload error:", err);
          alert("Error uploading mobile image: " + err.message);
        }
      } else if (values.fullpagemobile && typeof values.fullpagemobile === 'string') {
        // Keep existing path if it's a string (not a File)
        uplValues.fullpagemobile = values.fullpagemobile;
      }
      // If not a File and not empty, keep existing value (already in uplValues from values)
      
      console.log("Final uplValues before save:", {
        video1: uplValues.video1,
        fullpagedesktop: uplValues.fullpagedesktop,
        fullpagemobile: uplValues.fullpagemobile,
        title: uplValues.title,
        url: uplValues.url
      }); // Debug log
      
      // Ensure fullpagedesktop is not undefined or null
      if (!uplValues.fullpagedesktop && values.fullpagedesktop && typeof values.fullpagedesktop === 'string') {
        uplValues.fullpagedesktop = values.fullpagedesktop;
        console.log("Preserving existing fullpagedesktop:", values.fullpagedesktop);
      }
      
      // Ensure fullpagemobile is not undefined or null
      if (!uplValues.fullpagemobile && values.fullpagemobile && typeof values.fullpagemobile === 'string') {
        uplValues.fullpagemobile = values.fullpagemobile;
        console.log("Preserving existing fullpagemobile:", values.fullpagemobile);
      }
      if(values.clientphoto && values.clientphoto instanceof File) {
        var uplFiles = await fileUpload(values.clientphoto);
        uplValues.clientphoto = uplFiles.file.path;
      }


      try {
        console.log("Saving case study:", caseData._id);
        console.log("Image paths being saved:", {
          fullpagedesktop: uplValues.fullpagedesktop,
          fullpagemobile: uplValues.fullpagemobile
        });
        
        const response = await fetch("/api/cs/edit/"+caseData._id, {
          credentials: "include",
          method: "POST",
          headers: { "Content-Type": "application/json", authorization: JSON.stringify({ token }) },
          body: JSON.stringify(uplValues)
        });
        
        const responseData = await response.json();
        console.log("Save response:", response.status, responseData);
        
        if (response.status === 200) {
          setLoading(false);
          alert("Case study saved successfully! The image should now appear on the portfolio page.");
          Router.push("/dashboard/case-studies");
        } else if (response.status === 409) {
          setFieldError("url", "That url is already taken.");
          setLoading(false);
        } else {
          console.error("Editing failed:", response.status, responseData);
          alert("Error saving: " + (responseData.message || response.statusText));
          setNetworkErrors(true);
          setLoading(false);
        }
      } catch (err) {
        console.error("Save error:", err);
        alert("Error saving case study: " + err.message);
        setNetworkErrors(true);
        setLoading(false);
      }
  }
  const fileUpload = async (file) => {
    if (!file || !(file instanceof File)) {
      throw new Error("Invalid file provided");
    }
    const formData = new FormData();
    formData.append('file', file, file.name);
    console.log("Uploading file:", file.name, "Size:", file.size);
    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error("Upload failed:", response.status, errorText);
        throw new Error(`Upload failed: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log("Upload response:", data); // Debug log
      
      if (!data || !data.file || !data.file.path) {
        console.error("Invalid upload response:", data);
        throw new Error("Upload response missing file path");
      }
      
      return data;
    } catch (err) {
      console.error("File upload error:", err);
      throw err;
    }
  }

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

  const deleteCase = async () => {
    setDeleting(true);

    try {
      const response = await fetch("/api/cs/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json", authorization: JSON.stringify({ token }) },
        body: JSON.stringify({ cid: caseData._id })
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
              <CardTitle tag="h5">Add a Case Study</CardTitle>
            </CardHeader>
            <CardBody>
            <Formik
            initialValues={caseData}
              validationSchema={Yup.object({
                url: Yup.string()
                  .matches(
                    /[A-Za-z0-9\-\_]+$/,
                    "urls can only consist of letters, numbers, slashes and underscores."
                  ).required("You need a url."),
                title: Yup.string()
              })}
              onSubmit={editCase}
            >
              {formik => (
                <Form noValidate onSubmit={formik.handleSubmit}>
                   <Row>
                      <Col className="" md="6">
                        <FormGroup>
                          <label className="h6 text-dark">Title</label>
                          <Input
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
                      <Col className="" md="6">
                        <FormGroup>
                          <label className="h6 text-dark">Url</label>
                          <Input
                            name="url"
                            id="url"
                            type="text"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.url}
                            invalid={formik.touched.url && !!formik.errors.url}
                          />
                          <FormFeedback>{formik.errors.url}</FormFeedback>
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
                          <div className="h2">Portfolio Page Image:</div>
                          <p className="text-muted"><strong>Upload a photo here and it will appear on the portfolio page for this client.</strong></p>
                      </Col>
                      <Col md="6">
                        <FormGroup>

                          <label className="h6 text-dark" for="fullpagedesktop">
                          <p><strong>Portfolio Image (Required)</strong></p>
                          <Thumb file={formik.values.fullpagedesktop} />
                          </label>
                          <Input id="fullpagedesktop" name="fullpagedesktop" type="file" accept="image/*" onChange={(event) => {
                            formik.setFieldValue("fullpagedesktop", event.currentTarget.files[0]);
                          }} />
                          <FormFeedback>{formik.errors.fullpagedesktop}</FormFeedback>
                          <small className="text-muted">This image will appear on the portfolio page for this case study</small>

                        </FormGroup>

                      </Col>
                      <Col md="6">
                        <FormGroup>

                          <label className="h6 text-dark" for="fullpagemobile">
                          <p>Mobile Image (Optional - uses portfolio image if not provided)</p>
                          <Thumb file={formik.values.fullpagemobile} />
                          </label>
                          <Input id="fullpagemobile" name="fullpagemobile" type="file" accept="image/*" onChange={(event) => {
                            formik.setFieldValue("fullpagemobile", event.currentTarget.files[0]);
                          }} />
                          <FormFeedback>{formik.errors.fullpagemobile}</FormFeedback>
                          <small className="text-muted">Optional: Upload a different mobile image, or leave empty to use the portfolio image</small>

                        </FormGroup>

                      </Col>

                    </Row>
                    <Row>
                      <Col className="text-center mt-4 mb-2" md="12">
                          <div className="h2">Scroll Speed Controls:</div>
                          <p className="text-muted">Control how fast the images scroll on the homepage slider</p>
                      </Col>
                      <Col md="6">
                        <FormGroup>
                          <label className="h6 text-dark" for="desktopScrollSpeed">
                            <p>Desktop Image Scroll Speed</p>
                          </label>
                          <Input 
                            id="desktopScrollSpeed" 
                            name="desktopScrollSpeed" 
                            type="range" 
                            min="5" 
                            max="60" 
                            step="1"
                            value={formik.values.desktopScrollSpeed || 15}
                            onChange={(event) => {
                              formik.setFieldValue("desktopScrollSpeed", parseInt(event.target.value));
                            }}
                          />
                          <div className="d-flex justify-content-between">
                            <small className="text-muted">Slow (60s)</small>
                            <strong>{formik.values.desktopScrollSpeed || 15}s</strong>
                            <small className="text-muted">Fast (5s)</small>
                          </div>
                          <FormFeedback>{formik.errors.desktopScrollSpeed}</FormFeedback>
                          <small className="text-muted">Time in seconds for desktop image to scroll from top to bottom</small>
                        </FormGroup>
                      </Col>
                      <Col md="6">
                        <FormGroup>
                          <label className="h6 text-dark" for="mobileScrollSpeed">
                            <p>Mobile Image Scroll Speed</p>
                          </label>
                          <Input 
                            id="mobileScrollSpeed" 
                            name="mobileScrollSpeed" 
                            type="range" 
                            min="5" 
                            max="60" 
                            step="1"
                            value={formik.values.mobileScrollSpeed || 20}
                            onChange={(event) => {
                              formik.setFieldValue("mobileScrollSpeed", parseInt(event.target.value));
                            }}
                          />
                          <div className="d-flex justify-content-between">
                            <small className="text-muted">Slow (60s)</small>
                            <strong>{formik.values.mobileScrollSpeed || 20}s</strong>
                            <small className="text-muted">Fast (5s)</small>
                          </div>
                          <FormFeedback>{formik.errors.mobileScrollSpeed}</FormFeedback>
                          <small className="text-muted">Time in seconds for mobile image to scroll from top to bottom</small>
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
                              name="hideReadMoreButton"
                              id="hideReadMoreButton"
                              checked={formik.values.hideReadMoreButton || false}
                              onChange={(e) => {
                                formik.setFieldValue("hideReadMoreButton", e.target.checked);
                              }}
                            />{' '}
                            Hide "Read More" button on case study listing page
                          </Label>
                          <FormText className="text-muted">When checked, the "Read More" button will not appear on the portfolio/case studies listing page.</FormText>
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
                    <Row className="mt-4">
                      <div className="update ml-auto mr-auto">
                        <Button
                          className="btn-round"
                          color="success"
                          type="submit"
                          size="lg"
                          disabled={loading}
                        >
                          {loading ? (
                            <>
                              <Spinner size="sm" className="mr-2" />
                              Saving...
                            </>
                          ) : (
                            "💾 Save Case Study"
                          )}
                        </Button>
                      </div>
                    </Row>
                    {networkErrors && (
                      <Row className="mt-3">
                        <Col className="text-center">
                          <div className="alert alert-danger">
                            Error saving. Check console for details.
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
  const { pid } = ctx.query;

  const pathname = ctx.pathname;
  try {
    // Construct the URL properly
    let apiUrl = `/api/cs/${pid}`;
    if (ctx.req) {
      const protocol = ctx.req.headers['x-forwarded-proto'] || (ctx.req.connection.encrypted ? 'https' : 'http');
      const host = ctx.req.headers.host;
      apiUrl = `${protocol}://${host}/api/cs/${pid}`;
    } else if (typeof window !== 'undefined') {
      apiUrl = `${window.location.origin}/api/cs/${pid}`;
    } else if (process.env.HOST) {
      apiUrl = process.env.HOST + `/api/cs/${pid}`;
    }
    
    // Ask for user data from profile API
    const response = await fetch(apiUrl, {
      credentials: "include",
      headers: {
        authorization: JSON.stringify({ token })
      }
    });

    if (response.ok) {
      // Insert profile data into props - FIXED: added await
      const data = await response.json();
      return {
        token,
        reactive,
        caseData: data.caseData
      };
    } else {
      return logout();
    }
  } catch (err) {
    return logout();
  }
};
export default withAuthSync(Settings);
