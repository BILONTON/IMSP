import { Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="bg-success bg-opacity-10 border-top py-2 px-4">
      <Row className="align-items-center g-0">
        <Col xs={12} md={6} className="text-center text-md-start">
          <span className="text-success fw-semibold small" style={{ fontFamily: "serif" }}>
            S.G.S
          </span>
          <span className="text-muted small ms-2">
            © {new Date().getFullYear()} Système de Gestion des Stocks
          </span>
        </Col>
        <Col xs={12} md={6} className="text-center text-md-end mt-1 mt-md-0">
          <span className="text-muted" style={{ fontSize: "0.75rem" }}>
           &mdash; Tous droits réservés
          </span>
        </Col>
      </Row>
    </footer>
  );
};

export default Footer;