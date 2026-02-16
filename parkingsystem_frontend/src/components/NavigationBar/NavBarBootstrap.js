import React from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Offcanvas from "react-bootstrap/Offcanvas";
import "../NavigationBar/navbar.css";
import { useHistory } from "react-router-dom";

function NavBarBootstrap() {
  const history = useHistory();
  const profileHandleBookButtonClick = () => {
    history.push("/profile");
  };

  const homeHandleBookButtonClick = () => {
    history.push("/home");
  };

  const bookingsHandleBookButtonClick = () => {
    history.push("/mybookings");
  };

  const LogoutHandleBookButtonClick = () => {
    sessionStorage.removeItem("isloggedin");
    sessionStorage.removeItem("userName");
    sessionStorage.removeItem("userId");
    history.push("/login");
  };

  return (
    <>
      {[false].map((expand) => (
        <Navbar key={expand} bg="dark" expand={expand} className="mb-3 ">
          <Container fluid>
            <Navbar.Brand
              style={{ color: "white" }}
              className="navbar-brand"
              href="#"
            >
              Parking System
            </Navbar.Brand>
            <Navbar.Toggle
              style={{ color: "white" }}
              aria-controls={`offcanvasNavbar-expand-${expand}`}
            />
            <Navbar.Offcanvas
              id={`offcanvasNavbar-expand-${expand}`}
              aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
              placement="end"
            >
              <Offcanvas.Header closeButton>
                <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>
                  Menu
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <Nav className="justify-content-end flex-grow-1 pe-3">
                  <button
                    style={{
                      paddingBottom: "10px",
                      paddingTop: "10px",
                      backgroundColor: "transparent",
                      border: "none",
                      color: "#000000",
                      cursor: "pointer",
                      fontSize: "16px",
                      padding: 0,
                      float: "left",
                      textAlign: "left",
                    }}
                    onClick={profileHandleBookButtonClick}
                  >
                    Profile
                  </button>

                  <button
                    style={{
                      paddingBottom: "10px",
                      paddingTop: "10px",
                      backgroundColor: "transparent",
                      border: "none",
                      color: "#000000",
                      cursor: "pointer",
                      fontSize: "16px",
                      padding: 0,
                      float: "left",
                      textAlign: "left",
                    }}
                    onClick={homeHandleBookButtonClick}
                  >
                    Home
                  </button>

                  <button
                    style={{
                      paddingBottom: "10px",
                      paddingTop: "10px",
                      backgroundColor: "transparent",
                      border: "none",
                      color: "#000000",
                      cursor: "pointer",
                      fontSize: "16px",
                      padding: 0,
                      float: "left",
                      textAlign: "left",
                    }}
                    onClick={bookingsHandleBookButtonClick}
                  >
                    Bookings
                  </button>

                  <button
                    style={{
                      paddingBottom: "10px",
                      paddingTop: "350px",
                      backgroundColor: "transparent",
                      border: "none",
                      color: "#000000",
                      cursor: "pointer",
                      fontSize: "16px",
                      padding: 0,
                      float: "left",
                      textAlign: "left",
                    }}
                    onClick={LogoutHandleBookButtonClick}
                  >
                    Logout
                  </button>
                </Nav>
              </Offcanvas.Body>
            </Navbar.Offcanvas>
          </Container>
        </Navbar>
      ))}
    </>
  );
}

export default NavBarBootstrap;
