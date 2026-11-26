import { useState, useEffect } from "react";
import { Row, Col, Card, Form, Button } from "react-bootstrap";
import { PersonCircle } from "react-bootstrap-icons";
import axios from "axios";

import { useAuth } from "../context/AuthContext";

const Profile = () => {

    const { updateUser } = useAuth();
    const [formDta, setFormDta] = useState({ name: "", email: "", address: "", password: "", confirmPassword: "" });
    const [loading, setLoading] = useState(false);

    const headers = { Authorization: `Bearer ${localStorage.getItem("pos-token")}` };

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/user/profile", { headers });
            if (response.data.success) {
                const { name, email, address } = response.data.data;
                setFormDta({ name, email, address, password: "", confirmPassword: "" });
            }
        } catch (error) {
            console.error("Erreur fetchProfile:", error.response?.data || error.message);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormDta((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formDta.password && formDta.password !== formDta.confirmPassword) {
            alert("Les mots de passe ne correspondent pas !");
            return;
        }
        setLoading(true);
        try {
            const payload = { name: formDta.name, email: formDta.email, address: formDta.address };
            if (formDta.password) payload.password = formDta.password;
            const response = await axios.put("http://localhost:5000/api/user/profile", payload, { headers });
            if (response.data.success) {
                updateUser(response.data.data);
                alert("Profil mis à jour !");
                setFormDta((prev) => ({ ...prev, password: "", confirmPassword: "" }));
            }
        } catch (error) {
            console.error("Erreur handleSubmit:", error.response?.data || error.message);
            alert(error.response?.data?.error || "Une erreur est survenue.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="d-flex align-items-center gap-2 mb-4">
                <PersonCircle className="text-success fs-4" />
                <div>
                    <h5 className="mb-0 fw-bold text-success">Mon Profil</h5>
                    <small className="text-muted">Gérer vos informations personnelles</small>
                </div>
            </div>

            <Row className="justify-content-center">
                <Col xs={12} md={7} lg={5}>
                    <Card className="border-0 shadow-sm">
                        <Card.Header className="bg-success text-white py-2 px-3">
                            <span className="fw-semibold small">Informations du compte</span>
                        </Card.Header>
                        <Card.Body className="p-4">
                            <Form onSubmit={handleSubmit}>

                                <Form.Group className="mb-3">
                                    <Form.Label className="small fw-semibold text-success">Nom</Form.Label>
                                    <Form.Control
                                        type="text"
                                        size="sm"
                                        required
                                        name="name"
                                        value={formDta.name}
                                        onChange={handleChange}
                                        placeholder="Votre nom"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label className="small fw-semibold text-success">Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        size="sm"
                                        readOnly
                                        required
                                        name="email"
                                        value={formDta.email}
                                        onChange={handleChange}
                                        placeholder="Votre email"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label className="small fw-semibold text-success">Adresse</Form.Label>
                                    <Form.Control
                                        type="text"
                                        size="sm"
                                        required
                                        name="address"
                                        value={formDta.address}
                                        onChange={handleChange}
                                        placeholder="Votre adresse"
                                    />
                                </Form.Group>

                                <hr className="my-3" />
                                <p className="small text-muted mb-3">Laisser vide pour ne pas changer le mot de passe</p>

                                <Form.Group className="mb-3">
                                    <Form.Label className="small fw-semibold text-success">Nouveau mot de passe</Form.Label>
                                    <Form.Control
                                        type="password"
                                        size="sm"
                                        name="password"
                                        value={formDta.password}
                                        onChange={handleChange}
                                        placeholder="Nouveau mot de passe"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label className="small fw-semibold text-success">Confirmer le mot de passe</Form.Label>
                                    <Form.Control
                                        type="password"
                                        size="sm"
                                        name="confirmPassword"
                                        value={formDta.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="Confirmer le mot de passe"
                                    />
                                </Form.Group>

                                <Button
                                    type="submit"
                                    variant="success"
                                    size="sm"
                                    className="w-100"
                                    disabled={loading}
                                >
                                    {loading ? "En cours..." : "Sauvegarder"}
                                </Button>

                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </>
    );
};

export default Profile;