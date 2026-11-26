import { useState, useEffect } from "react";
import { Row, Col, Card, Form, Badge } from "react-bootstrap";
import { ClipboardFill } from "react-bootstrap-icons";
import DataTable from "react-data-table-component";
import axios from "axios";

const Orders = () => {

    const [orders, setOrders] = useState([]);
    const [filterText, setFilterText] = useState("");

    const headers = { Authorization: `Bearer ${localStorage.getItem("pos-token")}` };

    const fetchOrders = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/order", { headers });
            if (response.data.success) {
                setOrders(response.data.data);
            }
        } catch (error) {
            console.error("Erreur fetchOrders:", error.response?.data || error.message);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const columns = [
        {
            name: "#",
            selector: (row, index) => index + 1,
            width: "60px",
            sortable: false,
        },
        {
            name: "Produit",
            selector: (row) => row.produit?.nom,
            sortable: true,
            cell: (row) => <span className="fw-medium">{row.produit?.nom || "-"}</span>,
        },
        {
            name: "Catégorie",
            selector: (row) => row.produit?.categorie?.nom,
            sortable: true,
            cell: (row) => <span className="text-muted">{row.produit?.categorie?.nom || "-"}</span>,
        },
        {
            name: "Quantité",
            selector: (row) => row.quantite,
            sortable: true,
            cell: (row) => <span className="text-muted">{row.quantite}</span>,
        },
        {
            name: "Total",
            selector: (row) => row.total,
            sortable: true,
            cell: (row) => <span className="fw-semibold text-success">{row.total} FCFA</span>,
        },
        {
            name: "Par",
            selector: (row) => row.user?.name,
            sortable: true,
            cell: (row) => <span className="text-muted">{row.user?.name || "-"}</span>,
        },
        {
            name: "Date",
            selector: (row) => row.createdAt,
            sortable: true,
            cell: (row) => (
                <span className="text-muted">
                    {new Date(row.createdAt).toLocaleDateString("fr-FR", {
                        day: "2-digit", month: "2-digit", year: "numeric",
                        hour: "2-digit", minute: "2-digit"
                    })}
                </span>
            ),
        },
    ];

    const filteredData = orders.filter((o) =>
        o.produit?.nom?.toLowerCase().includes(filterText.toLowerCase()) ||
        o.produit?.categorie?.nom?.toLowerCase().includes(filterText.toLowerCase()) ||
        o.user?.name?.toLowerCase().includes(filterText.toLowerCase())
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
            <div className="d-flex align-items-center gap-2 mb-4">
                <ClipboardFill className="text-success fs-4" />
                <div>
                    <h5 className="mb-0 fw-bold text-success">Ventes</h5>
                    <small className="text-muted">Historique des ventes</small>
                </div>
            </div>

            <Row>
                <Col xs={12}>
                    <Card className="border-0 shadow-sm">
                        <Card.Header className="bg-white border-bottom py-2 px-3 d-flex align-items-center justify-content-between flex-wrap gap-2">
                            <div className="d-flex align-items-center gap-2">
                                <span className="fw-semibold small text-success">Liste des ventes</span>
                                <Badge bg="success" pill>{orders.length}</Badge>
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
                                paginationPerPage={10}
                                paginationRowsPerPageOptions={[10, 20, 50]}
                                noDataComponent={
                                    <div className="text-center text-muted py-5 small">
                                        Aucune vente trouvée.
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
        </>
    );
};

export default Orders;