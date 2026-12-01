import { Navbar, Container, Nav } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import "../styles/Navbar.css";

function AppNavbar() {
  const { favorites } = useFavorites();

  return (
    <Navbar expand="lg" sticky="top" className="app-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/" className="app-navbar__brand">
          <span className="app-navbar__mark" aria-hidden="true">▲</span>
          DevJobs
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
            <Nav.Link as={NavLink} to="/jobs">Find Jobs</Nav.Link>
            <Nav.Link as={NavLink} to="/about">About</Nav.Link>
            <Nav.Link as={NavLink} to="/saved">
              Saved
              {favorites.length > 0 && (
                <span className="app-navbar__count">{favorites.length}</span>
              )}
            </Nav.Link>
          </Nav>
          <Nav className="app-navbar__actions">
            <Nav.Link href="#" className="app-navbar__ghost">Sign in</Nav.Link>
            <Nav.Link href="#" className="app-navbar__cta">Post a Job</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;