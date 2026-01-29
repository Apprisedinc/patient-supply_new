"use strict";

import React, { useState, useEffect } from "react";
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
  ModalFooter,

} from "reactstrap";
import Layout from "../../components/Admin/layout";
import { logout, withAuthSync } from "../../utils/auth";
import nextCookie from "next-cookies";
import fetch from "isomorphic-unfetch";
import Link from "next/link";

function Clients({ token, cases = [], reactive, includeArchived = false }) {
  const [deleteModal, setDeleteModal] = useState(false);
  const [caseToDelete, setcaseToDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteNetworkErrors, setDeleteNetworkErrors] = useState(false);
  const [deleteProhibited, setDeleteProhibited] = useState(false);
  const [showArchived, setShowArchived] = useState(includeArchived);
  const [archiving, setArchiving] = useState(false);
  const [reordering, setReordering] = useState(false);
  const [featuring, setFeaturing] = useState(false);
  const [caseStudies, setCaseStudies] = useState(cases);
  
  // Update caseStudies when cases prop changes
  useEffect(() => {
    setCaseStudies(cases);
  }, [cases]);
  
  const toggleDeleteModal = (e, clientId) => {
    console.log(clientId);
    if(clientId) {
      setcaseToDelete(clientId);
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

  const deleteCase = async () => {
    setDeleting(true);

    try {
      const response = await fetch("/api/cs/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json", authorization: JSON.stringify({ token }) },
        body: JSON.stringify({ cid: caseToDelete })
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

  const archiveCase = async (caseId, archiveStatus) => {
    setArchiving(true);
    try {
      const response = await fetch("/api/cs/archive", {
        method: "POST",
        headers: { "Content-Type": "application/json", authorization: JSON.stringify({ token }) },
        body: JSON.stringify({ cid: caseId, archived: archiveStatus })
      });

      if (response.status === 200) {
        window.location.reload();
      } else {
        let error = new Error(response.statusText);
        error.response = response;
        throw error;
      }
    } catch (err) {
      console.error("Archive error:", err);
      alert("Failed to update archive status. Please try again.");
    }
    setArchiving(false);
  };

  const reorderCase = async (caseId, direction) => {
    if (!caseId) {
      console.error("Error: Case study ID is missing");
      return;
    }
    
    if (reordering) {
      console.log("Reorder already in progress, ignoring click");
      return;
    }
    
    // Find current index in the displayed list
    const currentIndex = caseStudies.findIndex(cs => cs._id.toString() === caseId.toString());
    if (currentIndex === -1) {
      console.error("Case study not found in list");
      return;
    }
    
    // Calculate target index
    let targetIndex;
    if (direction === "up" && currentIndex > 0) {
      targetIndex = currentIndex - 1;
    } else if (direction === "down" && currentIndex < caseStudies.length - 1) {
      targetIndex = currentIndex + 1;
    } else {
      console.log("Cannot move in that direction");
      return;
    }
    
    // Save current state for potential revert
    const previousState = [...caseStudies];
    
    // Optimistically update UI immediately
    const newCaseStudies = [...caseStudies];
    const temp = newCaseStudies[currentIndex];
    newCaseStudies[currentIndex] = newCaseStudies[targetIndex];
    newCaseStudies[targetIndex] = temp;
    setCaseStudies(newCaseStudies);
    
    setReordering(true);
    try {
      const response = await fetch("/api/cs/reorder", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json", 
          authorization: JSON.stringify({ token }) 
        },
        body: JSON.stringify({ cid: caseId, direction: direction })
      });
      
      const responseText = await response.text();
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (e) {
        throw new Error("Invalid response from server");
      }
      
      if (response.status === 200 && response.ok) {
        console.log("Reorder successful:", data);
        // The optimistic update already happened, so we're done
        // The order will be correct on next page load
      } else {
        console.error("Reorder failed:", data);
        // Revert optimistic update on error
        setCaseStudies(previousState);
        alert(data.message || "Failed to reorder case study. Please try again.");
      }
    } catch (err) {
      console.error("Reorder error:", err);
      // Revert optimistic update on error
      setCaseStudies(previousState);
      alert("Failed to reorder case study: " + err.message);
    } finally {
      setReordering(false);
    }
  };

  const toggleFeatured = async (caseId, currentFeatured) => {
    if (!caseId) {
      alert("Error: Case study ID is missing");
      return;
    }
    
    setFeaturing(true);
    const newFeaturedStatus = !currentFeatured;
    
    console.log("Toggling featured:", { caseId, currentFeatured, newFeaturedStatus });
    
    try {
      const response = await fetch("/api/cs/featured", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json", 
          authorization: JSON.stringify({ token }) 
        },
        body: JSON.stringify({ cid: caseId, featured: newFeaturedStatus })
      });

      console.log("Featured API response status:", response.status);

      if (response.status === 200) {
        const data = await response.json();
        console.log("Featured updated successfully:", data);
        alert("Featured status updated! Reloading page...");
        setTimeout(() => {
          window.location.reload();
        }, 500);
      } else {
        const errorData = await response.json().catch(() => ({ message: "Unknown error" }));
        console.error("Featured API error:", errorData);
        alert(errorData.message || "Failed to update featured status. You can only feature 3 case studies at a time.");
        setFeaturing(false);
      }
    } catch (err) {
      console.error("Featured toggle error:", err);
      alert("Failed to update featured status: " + err.message);
      setFeaturing(false);
    }
  };

  return (
  <Layout reactive={reactive} pageTitle="Dashboard">
    <div className="content">
      <Container fluid>
        <div className="content">
        <Row>
          <Col sm="8">
            <h2>Case Studies</h2>
          </Col>
          <Col sm="4" className="text-right">
            <Button 
              round 
              color={showArchived ? "secondary" : "info"} 
              onClick={() => {
                const newShowArchived = !showArchived;
                setShowArchived(newShowArchived);
                // Reload with new filter
                window.location.href = `/dashboard/case-studies${newShowArchived ? "?includeArchived=true" : ""}`;
              }}
              className="mr-2"
            >
              <i className="fa fa-archive"></i> {showArchived ? "Hide" : "Show"} Archived
            </Button>
            <Link href="case-studies/add"><Button round color="success" ><i className="fa fa-circle"></i> Add New Case Study</Button></Link>
          </Col>
        </Row>


        <Table  className="bg-white overflow-hidden">
          <thead className="text-primary">
            <th style={{width: "60px"}}>
              Order
            </th>
            <th style={{width: "100px"}}>
              Featured
            </th>
            <th>
              Name
            </th>
            <th>
              Url
            </th>
            <th>
              Description
            </th>
            <th className="text-right">
              Actions
            </th>
          </thead>
          <tbody>
            {
              caseStudies && caseStudies.length > 0 ? (
                caseStudies.map( (cstudy, index) =>
                  (<tr key={cstudy._id || cstudy.title}>
                    <td>
                      <div className="d-flex flex-column align-items-center" style={{minWidth: "50px"}}>
                        <Button 
                          type="button"
                          color="primary" 
                          size="sm" 
                          className="mb-1"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            console.log("Reorder up clicked:", cstudy._id, "Index:", index);
                            if (!reordering && index > 0) {
                              reorderCase(cstudy._id, "up");
                            }
                            return false;
                          }}
                          disabled={reordering || index === 0}
                          title="Move up"
                          style={{minWidth: "30px", padding: "2px 8px", cursor: (reordering || index === 0) ? "not-allowed" : "pointer"}}
                        >
                          <i className="fa fa-arrow-up"></i>
                        </Button>
                        <span className="text-muted my-1" style={{fontSize: "12px", fontWeight: "bold"}}>{index + 1}</span>
                        <Button 
                          type="button"
                          color="primary" 
                          size="sm" 
                          className="mt-1"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            console.log("Reorder down clicked:", cstudy._id, "Index:", index);
                            if (!reordering && index < cases.length - 1) {
                              reorderCase(cstudy._id, "down");
                            }
                            return false;
                          }}
                          disabled={reordering || index === caseStudies.length - 1}
                          title="Move down"
                          style={{minWidth: "30px", padding: "2px 8px", cursor: (reordering || index === caseStudies.length - 1) ? "not-allowed" : "pointer"}}
                        >
                          <i className="fa fa-arrow-down"></i>
                        </Button>
                      </div>
                    </td>
                    <td>
                      <Button 
                        color={cstudy.featured === true ? "success" : "secondary"} 
                        size="sm"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleFeatured(cstudy._id, cstudy.featured === true);
                        }}
                        disabled={featuring}
                        title={cstudy.featured === true ? "Featured on homepage (click to unfeature)" : "Click to feature on homepage"}
                        style={{minWidth: "80px", cursor: featuring ? "not-allowed" : "pointer"}}
                      >
                        <i className={`fa fa-${cstudy.featured === true ? "star" : "star-o"}`}></i> {cstudy.featured === true ? "Yes" : "No"}
                      </Button>
                    </td>
                    <td>
                    {cstudy.title}
                    </td>
                    <td>
                    {cstudy.url}
                    </td>
                    <td>
                    {cstudy.shortdesc}
                    </td>
                    <td className="text-right">
                      <Link href={"case-studies/edit/"+cstudy._id} ><Button round color="primary" size="sm" className="mr-1"><i className="fa fa-circle"></i> Edit</Button></Link>
                      <Button 
                        onClick={() => archiveCase(cstudy._id, !cstudy.archived)} 
                        color={cstudy.archived ? "warning" : "info"} 
                        size="sm" 
                        className="mr-1"
                        disabled={archiving}
                      >
                        <i className="fa fa-archive"></i> {cstudy.archived ? "Unarchive" : "Archive"}
                      </Button>
                      <Button onClick={(e) => toggleDeleteModal(e, cstudy._id)} color="danger" size="sm"><i className="fa fa-heart"></i> Delete</Button>
                    </td>
                  </tr>)
                )
              ) : (
                <tr>
                  <td colSpan="7" className="text-center">
                    No case studies found. {!process.env.DB && "MongoDB is not configured."}
                  </td>
                </tr>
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
          <ModalBody>Are you sure you want to delete the case study? This can't be undone.</ModalBody>
          <ModalFooter>
            {deleteNetworkErrors || deleteProhibited ? (
              <div className="text-danger">
                {deleteNetworkErrors
                  ? "One of us is experiencing network errors 😞"
                  : "Deleting the this case study is prohibited."}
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
                  onClick={deleteCase}
                  disabled={deleting}
                >
                  {deleting ? (
                    <Spinner size="sm" />
                  ) : (
                    "Yes, delete it"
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
    // Check if we should include archived items
    const includeArchived = ctx.query.includeArchived === "true";
    
    // Construct the URL properly - use request host if available, otherwise use relative URL
    let apiUrl = "/api/cs" + (includeArchived ? "?includeArchived=true" : "");
    if (ctx.req) {
      // Server-side: construct from request
      const protocol = ctx.req.headers['x-forwarded-proto'] || (ctx.req.connection.encrypted ? 'https' : 'http');
      const host = ctx.req.headers.host;
      apiUrl = `${protocol}://${host}/api/cs` + (includeArchived ? "?includeArchived=true" : "");
    } else if (typeof window !== 'undefined') {
      // Client-side: use current origin
      apiUrl = `${window.location.origin}/api/cs` + (includeArchived ? "?includeArchived=true" : "");
    } else if (process.env.HOST) {
      // Fallback to env variable if set
      apiUrl = process.env.HOST + "/api/cs" + (includeArchived ? "?includeArchived=true" : "");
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
        console.log(data);
        return { cases: data.cases || [], includeArchived: includeArchived };
      } else {
        return { cases: [], includeArchived: includeArchived };
      }
  } catch (err) {
    console.error("Error fetching case studies:", err);
    // Return empty cases instead of logging out if there's an error
    return { cases: [] };
  }
};


export default withAuthSync(Clients);
