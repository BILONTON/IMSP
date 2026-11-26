
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Navbar, Nav, Container, Button, Dropdown } from "react-bootstrap";
import {
  PersonFill,
  List,
  BoxArrowRight,
  PersonCircle
} from "react-bootstrap-icons";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/admin-dashboard", label: "Tableau de bord" },
  { to: "/admin-dashboard/categories", label: "Catégories" },
  { to: "/admin-dashboard/produits", label: "Produits" },
  { to: "/admin-dashboard/fournisseurs", label: "Fournisseurs" },
  { to: "/admin-dashboard/autres", label: "Autres" },
  { to: "/admin-dashboard/utilisateurs", label: "Utilisateurs" },
  { to: "/admin-dashboard/profile", label: "Profil" },
];

const Topbar = ({ onToggleSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Navbar
      bg="success"
      variant="dark"
      expand={false}
      sticky="top"
      className="px-3 py-2 shadow-sm"
      style={{ overflow: "visible" }}
    >
      <Container fluid className="p-0 gap-2">

        <div className="d-flex align-items-center gap-2">
          <Button
            variant="outline-light"
            size="sm"
            className="d-md-none border-0"
            onClick={onToggleSidebar}
          >
            <List size={20} />
          </Button>

          <Navbar.Brand
            as={Link}
            to="/admin-dashboard"
            className="fw-bold mb-0 fs-6 d-none d-md-block"
          >
            <img
              src="/img/logo.png"
              alt="S.G.S"
              style={{
                height: "38px",
                width: "auto",
                maxWidth: "100px",
                objectFit: "contain",
                display: "block"
              }}
            />
          </Navbar.Brand>
        </div>

        <span className="text-white fw-semibold small d-md-none">
          {navItems.find((n) => n.to === location.pathname)?.label || "S.G.S"}
        </span>

        <Nav className="ms-auto d-flex flex-row align-items-center gap-2">

          <Dropdown align="end">
            <Dropdown.Toggle
              as="span"
              bsPrefix=" "
              style={{ cursor: "pointer" }}
              className="d-flex align-items-center gap-2"
            >
              <div
                className="bg-white bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center text-white"
                style={{
                  width: 32,
                  height: 32,
                  flexShrink: 0
                }}
              >
                <PersonFill size={15} />
              </div>

              <span className="text-white small d-none d-lg-inline">
                {/* {user?.name || "Utilisateur"} */}
              </span>
            </Dropdown.Toggle>

            <Dropdown.Menu
              className="shadow border-0 mt-1"
              style={{
                minWidth: 200,
                position: "absolute",
                top: "100%",
                right: 0
              }}
            >
              <div className="px-3 py-2 border-bottom">
                <div className="fw-semibold text-success small">
                  {user?.name || "Utilisateur"}
                </div>

                <div className="text-muted" style={{ fontSize: "0.72rem" }}>
                  {user?.email || ""}
                </div>

                <span
                  className="badge bg-success bg-opacity-10 text-success"
                  style={{ fontSize: "0.65rem" }}
                >
                  {user?.role === "admin" ? "Admin" : "Personnel"}
                </span>
              </div>

              <Dropdown.Item
                as={Link}
                to="/admin-dashboard/profile"
                className="d-flex align-items-center gap-2 py-2"
              >
                <PersonCircle className="text-success" />
                Mon profil
              </Dropdown.Item>

              <Dropdown.Divider />

              <Dropdown.Item
                onClick={handleLogout}
                className="d-flex align-items-center gap-2 py-2 text-danger"
              >
                <BoxArrowRight />
                Déconnexion
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

        </Nav>
      </Container>
    </Navbar>
  );
};

export default Topbar;
