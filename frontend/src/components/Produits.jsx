import { useState, useEffect } from "react";
import { Row, Col, Card, Form, Button, Badge, Modal } from "react-bootstrap";
import { PlusCircleFill, TrashFill, PencilFill, BoxSeam } from "react-bootstrap-icons";
import DataTable from "react-data-table-component";
import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:5000/api" });
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("pos-token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

const Produits = () => {

    const [produits, setProduits] = useState([]);
    const [formDta, setFormDta] = useState({ nom: "", description: "", prix: "", stock: "", categorie: "" });
    const [categories, setCategories] = useState([]); 
    const [editId, setEditId] = useState(null);
    const [filterText, setFilterText] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchProduits();
        fetchCategories(); 
    }, []);

    const fetchProduits = async () => {
        try {
            const response = await api.get("/produit");
            if (response.data.success) {
                setProduits(response.data.data);
            }
        } catch (error) {
            console.error("Erreur fetchProduits:", error.response?.data || error.message);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await api.get("/categorie");
            if (response.data.success) {
                setCategories(response.data.data);
            }
        } catch (error) {
            console.error("Erreur fetchCategories:", error.response?.data || error.message);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormDta((prev) => ({ ...prev, [name]: value }));
    };

    const handleCancel = () => {
        setEditId(null);
        setFormDta({ nom: "", description: "", prix: "", stock: "", categorie: "" });
        setShowModal(false);
    };

    const handleEdit = (produit) => {
        setEditId(produit._id);
        setFormDta({
            nom: produit.nom || "",
            description: produit.description || "",
            prix: produit.prix || "",
            stock: produit.stock || "",
            categorie: produit.categorie?._id || produit.categorie || "",
        });
        setShowModal(true);
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            if (editId) {
                const response = await api.put(`/produit/${editId}`, formDta);
                if (response.data.success) {
                    setProduits(produits.map((p) => p._id === editId ? response.data.data : p));
                    handleCancel();
                    alert("Produit modifié !");
                }
            } else {
                const response = await api.post("/produit/add", formDta);
                if (response.data.success) {
                    setProduits([response.data.data, ...produits]);
                    handleCancel();
                    alert("Produit enregistré !");
                }
            }
        } catch (error) {
            console.error("Erreur handleSubmit:", error.response?.data || error.message);
            alert(error.response?.data?.error || "Une erreur est survenue.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            const response = await api.delete(`/produit/${id}`);
            if (response.data.success) {
                setProduits(produits.filter((p) => p._id !== id));
            }
        } catch (error) {
            console.error("Erreur handleDelete:", error.response?.data || error.message);
            alert(error.response?.data?.error || "Erreur lors de la suppression.");
        }
    };

    const columns = [
        {
            name: "#",
            selector: (row, index) => index + 1,
            width: "60px",
            sortable: false,
        },
        {
            name: "Nom",
            selector: (row) => row.nom,
            sortable: true,
            cell: (row) => <span className="fw-medium">{row.nom}</span>,
        },
        {
            name: "Description",
            selector: (row) => row.description,
            sortable: true,
            cell: (row) => <span className="text-muted">{row.description}</span>,
        },
        {
            name: "Prix",
            selector: (row) => row.prix,
            sortable: true,
            cell: (row) => <span className="text-muted">{row.prix}</span>,
        },
        {
            name: "Stock",
            selector: (row) => row.stock,
            sortable: true,
            cell: (row) => <span className="text-danger">{row.stock}</span>,
        },
        {
            name: "Catégorie",
            selector: (row) => row.categorie?.nom || row.categorie,
            sortable: true,
            cell: (row) => <span className="text-muted">{row.categorie?.nom || "-"}</span>,
        },
        {
            name: "Actions",
            right: true,
            cell: (row) => (
                <div className="d-flex gap-1">
                    <Button
                        variant="outline-success"
                        size="sm"
                        className="py-0 px-2"
                        onClick={() => handleEdit(row)}
                    >
                        <PencilFill size={11} />
                    </Button>
                    <Button
                        variant="outline-danger"
                        size="sm"
                        className="py-0 px-2"
                        onClick={() => {
                            if (window.confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) {
                                handleDelete(row._id);
                            }
                        }}
                    >
                        <TrashFill size={11} />
                    </Button>
                </div>
            ),
        },
    ];

    const filteredData = produits.filter((p) =>
        p.nom?.toLowerCase().includes(filterText.toLowerCase()) ||
        p.description?.toLowerCase().includes(filterText.toLowerCase())
    );

    const customStyles = {
        headRow: {
            style: {
                backgroundColor: "#f8f9fa",
                borderBottomWidth: "1px",
                borderBottomStyle: "solid",
                borderBottomColor: "#dee2e6",
                fontWeight: "600",
                fontSize: "0.8rem",
                color: "#198754",
            },
        },
        rows: {
            style: {
                fontSize: "0.85rem",
                "&:hover": { backgroundColor: "#f0fdf4" },
            },
        },
        pagination: {
            style: {
                fontSize: "0.8rem",
                borderTopWidth: "1px",
                borderTopStyle: "solid",
                borderTopColor: "#dee2e6",
            },
        },
    };

    return (
        <>
            <div className="d-flex align-items-center justify-content-between mb-4">
                <div className="d-flex align-items-center gap-2">
                    <BoxSeam className="text-success fs-4" />
                    <div>
                        <h5 className="mb-0 fw-bold text-success">Produits</h5>
                        <small className="text-muted">Gérer les produits</small>
                    </div>
                </div>
                <Button
                    variant="success"
                    size="sm"
                    className="d-flex align-items-center gap-2"
                    onClick={() => { handleCancel(); setShowModal(true); }}
                >
                    <PlusCircleFill size={14} />
                    Ajouter un produit
                </Button>
            </div>

            <Row>
                <Col xs={12}>
                    <Card className="border-0 shadow-sm">
                        <Card.Header className="bg-white border-bottom py-2 px-3 d-flex align-items-center justify-content-between flex-wrap gap-2">
                            <div className="d-flex align-items-center gap-2">
                                <span className="fw-semibold small text-success">Liste des produits</span>
                                <Badge bg="success" pill>{produits.length}</Badge>
                            </div>
                            <Form.Control
                                type="text"
                                size="sm"
                                placeholder="Rechercher..."
                                value={filterText}
                                onChange={(e) => setFilterText(e.target.value)}
                                style={{ maxWidth: 180 }}
                            />
                        </Card.Header>
                        <Card.Body className="p-0">
                            <DataTable
                                columns={columns}
                                data={filteredData}
                                pagination
                                selectableRows
                                paginationPerPage={5}
                                paginationRowsPerPageOptions={[5, 10, 20]}
                                noDataComponent={
                                    <div className="text-center text-muted py-5 small">
                                        Aucun produit trouvé.
                                    </div>
                                }
                                customStyles={customStyles}
                                highlightOnHover
                                responsive
                            />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Modal show={showModal} onHide={handleCancel} centered>
                <Modal.Header closeButton className="border-bottom py-2 px-3">
                    <Modal.Title className="fw-bold text-success fs-6">
                        {editId ? "✏ Modifier le produit" : "Nouveau produit"}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className="px-4 py-3">
                    <Form>

                        <Form.Group className="mb-3">
                            <Form.Label className="small fw-semibold text-success">Nom</Form.Label>
                            <Form.Control
                                type="text"
                                size="sm"
                                placeholder="Ex: Laptop Dell"
                                name="nom"
                                value={formDta.nom}
                                onChange={handleChange}
                               
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label className="small fw-semibold text-success">Description</Form.Label>
                            <Form.Control
                                type="text"
                                size="sm"
                                placeholder="Ex: Neuf"
                                name="description"
                                value={formDta.description}
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label className="small fw-semibold text-success">Prix</Form.Label>
                            <Form.Control
                                type="number"
                                size="sm"
                                placeholder="Ex: 1000000"
                                name="prix"
                                value={formDta.prix}
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label className="small fw-semibold text-success">Stock</Form.Label>
                            <Form.Control
                                type="number"
                                size="sm"
                                placeholder="Ex: 01"
                                name="stock"
                                value={formDta.stock}
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <Form.Group className="mb-1">
                            <Form.Label className="small fw-semibold text-success">Catégorie</Form.Label>
                            <Form.Select
                                name="categorie"
                                value={formDta.categorie}
                                onChange={handleChange}
                            >
                                <option value="">-------Sélectionner une catégorie--------</option>
                                {categories.map((categorie) => (
                                    <option key={categorie._id} value={categorie._id}>{categorie.nom}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>

                    </Form>
                </Modal.Body>
                <Modal.Footer className="border-top py-2 px-3">
                    <Button variant="outline-secondary" size="sm" onClick={handleCancel}>
                        Annuler
                    </Button>
                    <Button
                        variant="success"
                        size="sm"
                        className="d-flex align-items-center gap-1"
                        onClick={handleSubmit}
                        disabled={loading}
                    >
                        <PlusCircleFill size={13} />
                        {loading ? "En cours..." : editId ? "Modifier" : "Ajouter"}
                    </Button>
                </Modal.Footer>
            </Modal>

        </>
    );
};

export default Produits;