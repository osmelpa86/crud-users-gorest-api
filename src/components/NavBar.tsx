import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom"; // 1. Importa Link
import { menuItems } from "../models/menu-items.ts";

export const NavBar = () => {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        {/* 2. Reemplaza href por as={Link} y to="/" */}
        <Navbar.Brand as={Link} to="/">
          Users CRUD
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {menuItems.map((item) => (
              // 3. Cambia href por as={Link} y to={item.path}
              <Nav.Link key={item.path} as={Link} to={item.path}>
                {item.name}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
