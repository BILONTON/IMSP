import { useState, useEffect } from "react";
import { Row, Col, Card, Form, Button, Badge, Modal } from "react-bootstrap";
import { BoxSeam, CartFill, PlusCircleFill } from "react-bootstrap-icons";
import DataTable from "react-data-table-component";
import axios from "axios";

const PersoProduit = () => {

    const [produits, setProduits] = useState([]);
    const [categories, setCategories] = useState([]);
    const [filterText, setFilterText] = useState("");
    const [selectedCategorie, setSelectedCategorie] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [showStockAlert, setShowStockAlert] = useState(false);
    const [loading, setLoading] = useState(false);
    const [orderDta, setOrderDta] = useState({
        produitId: "",
        nomProduit: "",
        quantite: 1,
        total: 0,
        stock: 0,
        prix: 0
    });

    const headers = { Authorization: `Bearer ${localStorage.getItem("pos-token")}` };

    useEffect(() => {
        fetchProduits();
        fetchCategories();
    }, []);

    const fetchProduits = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/produit", { headers });
            if (response.data.success) {
                setProduits(response.data.data);
            }
        } catch (error) {
            console.error("Erreur fetchProduits:", error.response?.data || error.message);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/categorie", { headers });
            if (response.data.success) {
                setCategories(response.data.data);
            }
        } catch (error) {
            console.error("Erreur fetchCategories:", error.response?.data || error.message);
        }
    };

    const handleOpenOrder = (produit) => {
        setOrderDta({
            produitId: produit._id,
            nomProduit: produit.nom,
            quantite: 1,
            stock: produit.stock,
            prix: produit.prix,
            total: produit.prix
        });
        setShowModal(true);
    };

    const handleQuantiteChange = (e) => {
        const quantite = parseInt(e.target.value) || 1;
        setOrderDta((prev) => ({
            ...prev,
            quantite,
            total: quantite * prev.prix
        }));
    };

    const handleCancel = () => {
        setShowModal(false);
        setOrderDta({ produitId: "", nomProduit: "", quantite: 1, total: 0, stock: 0, prix: 0 });
    };

    const handleSave = async () => {
        if (orderDta.quantite < 1) return;
        if (orderDta.quantite > orderDta.stock) {
            setShowStockAlert(true);
            return;
        }
        setLoading(true);
        try {
            const response = await axios.post("http://localhost:5000/api/order/add", {
                produit: orderDta.produitId,
                quantite: orderDta.quantite,
                total: orderDta.total
            }, { headers });
            if (response.data.success) {
                await fetchProduits();
                handleCancel();
                alert("Commande enregistrée !");
            }
        } catch (error) {
            console.error("Erreur handleSave:", error.response?.data || error.message);
            alert(error.response?.data?.error || "Une erreur est survenue.");
        } finally {
            setLoading(false);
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
                        onClick={() => handleOpenOrder(row)}
                    >
                        <CartFill size={11} />
                    </Button>
                </div>
            ),
        },
    ];

    const filteredData = produits.filter((p) => {
        const matchText =
            p.nom?.toLowerCase().includes(filterText.toLowerCase()) ||
            p.description?.toLowerCase().includes(filterText.toLowerCase());
        const matchCategorie = selectedCategorie
            ? (p.categorie?._id || p.categorie) === selectedCategorie
            : true;
        return matchText && matchCategorie;
    });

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
                        <small className="text-muted">Liste des produits disponibles</small>
                    </div>
                </div>
                <Form.Select
                    size="sm"
                    style={{ maxWidth: 200 }}
                    value={selectedCategorie}
                    onChange={(e) => setSelectedCategorie(e.target.value)}
                >
                    <option value="">Toutes les catégories</option>
                    {categories.map((cat) => (
                        <option key={cat._id} value={cat._id}>{cat.nom}</option>
                    ))}
                </Form.Select>
            </div>

            <Row>
                <Col xs={12}>
                    <Card className="border-0 shadow-sm">
                        <Card.Header className="bg-white border-bottom py-2 px-3 d-flex align-items-center justify-content-between flex-wrap gap-2">
                            <div className="d-flex align-items-center gap-2">
                                <span className="fw-semibold small text-success">Liste des produits</span>
                                <Badge bg="success" pill>{filteredData.length}</Badge>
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
                        Commander — {orderDta.nomProduit}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className="px-4 py-3">
                    <Form>

                        <Form.Group className="mb-3">
                            <Form.Label className="small fw-semibold text-success">Prix unitaire</Form.Label>
                            <Form.Control
                                type="text"
                                size="sm"
                                value={`${orderDta.prix} FCFA`}
                                disabled
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label className="small fw-semibold text-success">
                                Quantité <span className="text-muted fw-normal">(Stock : {orderDta.stock})</span>
                            </Form.Label>
                            <Form.Control
                                type="number"
                                size="sm"
                                min={1}
                                placeholder="Ex: 2"
                                value={orderDta.quantite}
                                onChange={handleQuantiteChange}
                            />
                        </Form.Group>

                        <Form.Group className="mb-1">
                            <Form.Label className="small fw-semibold text-success">Total</Form.Label>
                            <Form.Control
                                type="text"
                                size="sm"
                                value={`${orderDta.total} FCFA`}
                                disabled
                                className="fw-bold text-success"
                            />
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
                        onClick={handleSave}
                        disabled={loading}
                    >
                        <PlusCircleFill size={13} />
                        {loading ? "En cours..." : "Sauvegarder"}
                    </Button>
                </Modal.Footer>
            </Modal>
            <Modal show={showStockAlert} onHide={() => setShowStockAlert(false)} centered size="sm">
                <Modal.Header closeButton className="border-bottom py-2 px-3">
                    <Modal.Title className="fw-bold text-danger fs-6">
                        Stock insuffisant
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className="px-4 py-3 text-center">
                    <p className="mb-1">La quantité demandée dépasse le stock disponible.</p>
                    <p className="fw-bold text-danger mb-0">Stock disponible : {orderDta.stock}</p>
                </Modal.Body>
                <Modal.Footer className="border-top py-2 px-3 justify-content-center">
                    <Button variant="danger" size="sm" onClick={() => setShowStockAlert(false)}>
                        Compris
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default PersoProduit;