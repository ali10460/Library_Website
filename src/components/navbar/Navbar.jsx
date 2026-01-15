import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Offcanvas from "react-bootstrap/Offcanvas";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function MyNavbar() {
  let activeStyle = {
    borderBottom: "2px solid black",
  };

  let expand = "md";
  return (
    <Navbar
      expand={expand}
      style={{ backgroundColor: "rgba(185, 143, 253, 1)" }}
      className="mb-3"
    >
      <Container>
        <Navbar.Brand
          href="#"
          style={{ fontFamily: "lalezar", fontSize: "25px" }}
        >
          کتابخانه الفبای پارسی
          <i className="fa-solid fa-book-open"></i>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
        <Navbar.Offcanvas
          id={`offcanvasNavbar-expand-${expand}`}
          aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
          placement="start"
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>
              کتابخانه الفبای پارسی
              <i className="fa-solid fa-book-open"></i>
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Nav className="justify-content-end flex-grow-1 pe-3">
              <NavLink
                to="/"
                style={({ isActive }) => (isActive ? activeStyle : null)}
                className="nav-link"
              >
                صفحه اصلی
              </NavLink>
              <NavLink
                to="/about"
                style={({ isActive }) => (isActive ? activeStyle : null)}
                className={`nav-link`}
              >
                درباره ما
              </NavLink>
              <NavLink
                to="/article"
                style={({ isActive }) => (isActive ? activeStyle : null)}
                className="nav-link"
              >
                مقالات
              </NavLink>
              <NavLink
                to="/panel"
                style={({ isActive }) => (isActive ? activeStyle : null)}
                className="nav-link"
              >
                پنل
              </NavLink>
              <NavLink
                to="/login"
                style={({ isActive }) => (isActive ? activeStyle : null)}
                className="nav-link"
              >
                ورود
              </NavLink>
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;
