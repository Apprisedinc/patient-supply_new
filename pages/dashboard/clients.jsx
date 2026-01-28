ts n"use strict";

import React, { useState } from "react";
import {
  Container,
  Table,
  Button,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  CardTitle,
  Row,
  Col,
  Spinner,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter
} from "reactstrap";
import Layout from "../../components/Admin/layout";
import { logout, withAuthSync } from "../../utils/auth";
import nextCookie from "next-cookies";
import fetch from "isomorphic-unfetch";
import Link from "next/link";

function Clients({ token, users, reactive }) {
  const [deleteModal, setDeleteModal] = useState(false);
  const [clientToDelete, setClientToDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteNetworkErrors, setDeleteNetworkErrors] = useState(false);
  const [deleteProhibited, setDeleteProhibited] = useState(false);

  const toggleDeleteModal = (e, clientId) => {
    console.log(clientId);
    if(clientId) {
      setClientToDelete(clientId);
    }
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
        headers: { "Content-Type": "application/json", authorization: JSON.stringify({ token }) },
        body: JSON.stringify({ userId: clientToDelete })
      });

      if (response.status === 200 || response.status === 401) {
        window.location.reload();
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
  <Layout reactive={reactive} pageTitle="Dashboard">
    <div className="content">
      <Container fluid>
        <div className="content">
        <Row>
          <Col sm="8">
            <h2>Clients</h2>
          </Col>
          <Col sm="4" className="text-right">
            <Link   href="clients/add"><Button round color="success" icon><i className="fa fa-circle"></i> Add New Client</Button></Link>
          </Col>
        </Row>
        <Table  className="bg-white overflow-hidden">
          <thead className="text-primary">
            <th>
              username
            </th>
            <th>
              Name
            </th>
            <th className="text-right">
              Actions
            </th>
          </thead>
          <tbody>
            {
              users.map( (user) =>
                (<tr>
                  <td>
                  {user.username}
                  </td>
                  <td>
                  </td>
                  <td>
                  {user.name}
                  </td>
                  <td className="text-right">
                    <Link href={"clients/edit/"+user._id} ><Button round color="primary" size="sm"><i className="fa fa-circle"></i> Edit</Button></Link>
                    <Button onClick={(e) => toggleDeleteModal(e, user._id)} color="danger" size="sm"><i className="fa fa-heart"></i> Delete</Button>
                  </td>
                </tr>)

            )
          }
          </tbody>
          </Table>
        </div>
        <Modal
          isOpen={deleteModal}
          centered
          toggle={toggleDeleteModal}
        >
          <ModalHeader
            toggle={toggleDeleteModal}
            close={closeModalBtn}
          >
            Delete account
          </ModalHeader>
          <ModalBody>Are you sure you want to delete the client {clientToDelete}? This can't be undone.</ModalBody>
          <ModalFooter>
            {deleteNetworkErrors || deleteProhibited ? (
              <div className="text-danger">
                {deleteNetworkErrors
                  ? "One of us is experiencing network errors 😞"
                  : "Deleting the demo account is prohibited."}
              </div>
            ) : (
              <>
                <Button
                  color="secondary"
                  onClick={toggleDeleteModal}
                  disabled={deleting}
                >
                  Cancel
                </Button>
                <Button
                  color="danger"
                  onClick={deleteAccount}
                  disabled={deleting}
                >
                  {deleting ? (
                    <Spinner size="sm" />
                  ) : (
                    "Yes, delete the client"
                  )}
                </Button>
              </>
            )}
          </ModalFooter>
        </Modal>

      </Container>
    </div>
  </Layout>
);
}
Clients.getInitialProps = async ctx => {
  // Grab user _id from auth cookie
  const { token, reactive } = nextCookie(ctx);
  if(reactive == "false" || reactive == false) {
    console.log('not reactive');
    return logout();
  }

  try {
    // Construct the URL properly
    let apiUrl = "/api/users";
    if (ctx.req) {
      const protocol = ctx.req.headers['x-forwarded-proto'] || (ctx.req.connection.encrypted ? 'https' : 'http');
      const host = ctx.req.headers.host;
      apiUrl = `${protocol}://${host}/api/users`;
    } else if (typeof window !== 'undefined') {
      apiUrl = `${window.location.origin}/api/users`;
    } else if (process.env.HOST) {
      apiUrl = process.env.HOST + "/api/users";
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
      console.log(props);
      return props;
    } else {
      return logout();
    }
  } catch (err) {
    return logout();
  }
};


export default withAuthSync(Clients);
