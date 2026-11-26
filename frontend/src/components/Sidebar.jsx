import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button, Offcanvas } from "react-bootstrap";
import {
  TagsFill, HouseFill, PeopleFill, BoxSeam,
  BoxArrowRight, Truck, CartFill, ChevronRight
} from "react-bootstrap-icons";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/admin-dashboard",              label: "Tableau de bord", icon: <HouseFill />,  isParent: true  },
  { to: "/admin-dashboard/produits",     label: "Produits",        icon: <BoxSeam />,    isParent: false },
  { to: "/admin-dashboard/categories",   label: "Catégories",      icon: <TagsFill />,   isParent: false },
  { to: "/admin-dashboard/autres",       label: "ventes",          icon: <CartFill />,   isParent: false },
  { to: "/admin-dashboard/fournisseurs", label: "Fournisseurs",    icon: <Truck />,      isParent: false },
  { to: "/admin-dashboard/utilisateurs", label: "Utilisateurs",    icon: <PeopleFill />, isParent: false },
];

const navItemPersonnel = [
  { to: "/personnel-dashboard/produits", label: "Produits",     icon: <BoxSeam />,    isParent: false },
  { to: "/personnel-dashboard/autres",   label: "Commandes",       icon: <CartFill />,   isParent: false },
  { to: "/personnel-dashboard/profile",  label: "Profile",      icon: <Truck />,      isParent: false },
];

const SidebarContent = ({ onClose, showClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [menu, setMenu] = useState(navItemPersonnel);

  useEffect(() => {
    if (user && user.role === "admin") {
      setMenu(navItems);
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="d-flex flex-column" style={{ height: "100%", minHeight: 0 }}>

      <div className="bg-white bg-gradient px-3 py-3 d-flex align-items-start justify-content-between flex-shrink-0">
        {showClose && (
          <button
            onClick={onClose}
            className="btn-close btn-close-success mt-1"
            aria-label="Fermer"
          />
        )}
      </div>

      <div className="flex-grow-1 overflow-auto px-2 py-2">
        {menu.map((item) => {
          const active = item.isParent
            ? location.pathname === item.to
            : location.pathname.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={`d-flex align-items-center gap-2 rounded mb-1 px-3 py-2 small fw-medium text-decoration-none w-100 ${
                active ? "bg-success text-white" : "text-dark"
              }`}
            >
              <span className={active ? "text-white" : "text-success"}>{item.icon}</span>
              <span className="flex-grow-1">{item.label}</span>
              {active && <ChevronRight size={12} />}
            </Link>
          );
        })}
      </div>

      <div className="px-3 py-3 border-top flex-shrink-0">
        <Button
          variant="outline-danger"
          size="sm"
          className="w-100 d-flex align-items-center justify-content-center gap-2"
          onClick={handleLogout}
        >
          <BoxArrowRight /> Déconnexion
        </Button>
      </div>

    </div>
  );
};

const Sidebar = ({ show, onHide }) => {
  return (
    <>
      <div
        className="d-none d-md-flex flex-column bg-white border-end shadow-sm"
        style={{ width: 240, minHeight: "100%", flexShrink: 0 }}
      >
        <SidebarContent onClose={() => {}} showClose={false} />
      </div>

      <Offcanvas
        show={show}
        onHide={onHide}
        placement="start"
        style={{ width: 260 }}
      >
        <Offcanvas.Body className="p-0 d-flex flex-column" style={{ height: "100%", overflow: "hidden" }}>
          <SidebarContent onClose={onHide} showClose={true} />
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default Sidebar;