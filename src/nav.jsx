import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import logo from "./assets/logo.png";
import { NavLink } from "react-router-dom";
import "./nav.css";

export default function Navs() {
  const menuItems = [
    { label: "HOME", path: "/" },
    { label: "ABOUT", path: "/about" },
    { label: "GALLERY", path: "/gallery" },
    { label: "OUR ROOMS", path: "/cards" },
    { label: "BLOG", path: "/blog" },
    { label: "CONTACT US", path: "/contact" },
  ];

  return (
    <Navbar bg="light" expand="lg" className="px-3 shadow-sm">
      <Container>
        <Navbar.Brand href="/" className="d-flex align-items-center">
          <img
            src={logo}
            alt="logo"
            width="100"
            height="40"
            className="d-inline-block align-top me-2"
          />
        </Navbar.Brand>

       
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `nav-link fw-bold ${isActive ? "active-link" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}