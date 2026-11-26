import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
  Spinner,
} from "react-bootstrap";
import { PersonFill, LockFill } from "react-bootstrap-icons";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password },
      );

      if (response.data.success) {
        await login(response.data.user, response.data.token);

        if (response.data.user.role === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/personnel-dashboard");
        }
      } else {
        setError(response.data.error);
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container fluid className="p-0 min-vh-100">
      <Row className="g-0 min-vh-100 flex-column flex-md-row">
        <Col
          xs={12}
          md={6}
          className="position-relative"
          style={{ minHeight: "260px" }}
        >
          <img
            src="/img/login.png"
            alt="Illustration de connexion sécurisée"
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </Col>

        <Col
          xs={12}
          md={6}
          className="d-flex align-items-center justify-content-center bg-white p-4"
        >
          <Card className="shadow border-0 w-100" style={{ maxWidth: "420px" }}>
            <Card.Body className="p-4">
              <div className="text-center mb-4">
                <h3
                  className="fw-bold text-success"
                  style={{ fontFamily: "serif" }}
                >
                  Connexion
                </h3>
                <p className="text-muted small mb-0">
                  Bienvenue. Veuillez vous identifier.
                </p>
              </div>

              {error && (
                <Alert variant="danger" className="mb-3 py-2 small">
                  ⚠ {error}
                </Alert>
              )}

              <Form onSubmit={handleSubmit} noValidate>
                <Form.Group className="mb-3">
                  <Form.Label className="text-success fw-semibold small">
                    Email
                  </Form.Label>
                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <PersonFill className="text-success" />
                    </span>
                    <Form.Control
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@gmail.com"
                      autoComplete="email"
                    />
                  </div>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="text-success fw-semibold small">
                    Mot de passe
                  </Form.Label>
                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <LockFill className="text-success" />
                    </span>
                    <Form.Control
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      autoComplete="current-password"
                    />
                  </div>
                </Form.Group>

           

                <Button
                  type="submit"
                  variant="success"
                  className="w-100"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Spinner animation="border" size="sm" className="me-2" />
                      Connexion en cours…
                    </>
                  ) : (
                    "Se connecter"
                  )}
                </Button>
              </Form>

              <hr className="my-3" />

            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
