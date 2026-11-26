import { useState, useEffect } from "react";
import { Row, Col, Card, Badge } from "react-bootstrap";
import { BoxSeam, Stack, CartFill, CurrencyDollar } from "react-bootstrap-icons";
import axios from "axios";

const Dashboard = () => {

    const [stats, setStats] = useState(null);
    const headers = { Authorization: `Bearer ${localStorage.getItem("pos-token")}` };

    const fetchStats = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/dashboard/stats", { headers });
            if (response.data.success) {
                setStats(response.data.data);
            }
        } catch (error) {
            console.error("Erreur fetchStats:", error.response?.data || error.message);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    const statCards = stats ? [
        { label: "Types Produits", value: stats.totalProduits, icon: <BoxSeam size={22} />, color: "success" },
        { label: "Quantité Stock ", value: stats.totalStock, icon: <Stack size={22} />, color: "primary" },
        { label: "Commandes Today", value: stats.orderToday, icon: <CartFill size={22} />, color: "success" },
        { label: "Total prix de vente", value: `${stats.revenueToday} FCFA`, icon: <CurrencyDollar size={22} />, color: "primary" },
    ] : [];

    return (
        <>
            <div className="d-flex align-items-center gap-2 mb-4">
                <div>
                    <h5 className="mb-0 fw-bold text-primary">Tableau de bord</h5>
                    <small className="text-muted">Vue d'ensemble</small>
                </div>
            </div>

            <Row className="g-3 mb-4">
                {statCards.map((card, i) => (
                    <Col key={i} xs={12} sm={6} lg={3}>
                        <Card className="border-0 shadow-sm h-100">
                            <Card.Body className="d-flex align-items-center gap-3 p-3">
                                <div className={`bg-${card.color} bg-opacity-10 text-${card.color} rounded p-2`}>
                                    {card.icon}
                                </div>
                                <div>
                                    <div className="text-muted small">{card.label}</div>
                                    <div className="fw-bold fs-5">{card.value}</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            <Row className="g-3">

                <Col xs={12} lg={4}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Header className="bg-white border-bottom py-2 px-3 d-flex align-items-center gap-2">
                            <span className="fw-semibold small text-success">Rupture de stock</span>
                            <Badge bg="success" pill>{stats?.outOfStock?.length || 0}</Badge>
                        </Card.Header>
                        <Card.Body className="p-0">
                            {!stats || stats.outOfStock.length === 0 ? (
                                <div className="text-center text-muted py-4 small">Aucun produit en rupture</div>
                            ) : (
                                <table className="table table-sm table-hover mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th className="small text-muted fw-semibold px-3">Produit</th>
                                            <th className="small text-muted fw-semibold">Catégorie</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {stats.outOfStock.map((p) => (
                                            <tr key={p._id}>
                                                <td className="px-3 small fw-medium">{p.nom}</td>
                                                <td className="small text-muted">{p.categorie?.nom || "-"}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} lg={4}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Header className="bg-white border-bottom py-2 px-3 d-flex align-items-center gap-2">
                            <span className="fw-semibold small text-success">Meilleures ventes</span>
                            <Badge bg="success" pill>{stats?.highestSale?.length || 0}</Badge>
                        </Card.Header>
                        <Card.Body className="p-0">
                            {!stats || stats.highestSale.length === 0 ? (
                                <div className="text-center text-muted py-4 small">Aucune vente enregistrée</div>
                            ) : (
                                <table className="table table-sm table-hover mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th className="small text-muted fw-semibold px-3">Produit</th>
                                            <th className="small text-muted fw-semibold">Vendu</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {stats.highestSale.map((s) => (
                                            <tr key={s._id}>
                                                <td className="px-3 small fw-medium">{s.produit?.nom}</td>
                                                <td className="small text-muted">{s.totalVendu}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} lg={4}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Header className="bg-white border-bottom py-2 px-3 d-flex align-items-center gap-2">
                            <span className="fw-semibold small text-primary">Stock faible</span>
                            <Badge bg="primary" pill>{stats?.lowStock?.length || 0}</Badge>
                        </Card.Header>
                        <Card.Body className="p-0">
                            {!stats || stats.lowStock.length === 0 ? (
                                <div className="text-center text-muted py-4 small">Aucun produit en stock faible</div>
                            ) : (
                                <table className="table table-sm table-hover mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th className="small text-muted fw-semibold px-3">Produit</th>
                                            <th className="small text-muted fw-semibold">Catégorie</th>
                                            <th className="small text-muted fw-semibold">Stock</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {stats.lowStock.map((p) => (
                                            <tr key={p._id}>
                                                <td className="px-3 small fw-medium">{p.nom}</td>
                                                <td className="small text-muted">{p.categorie?.nom || "-"}</td>
                                                <td><Badge bg="primary" pill>{p.stock}</Badge></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </Card.Body>
                    </Card>
                </Col>

            </Row>
        </>
    );
};

export default Dashboard;