import { useState, useEffect } from "react";
import { Row, Col, Card, Form, Button, Badge, Modal } from "react-bootstrap";
import { PlusCircleFill, TrashFill, PencilFill, TruckFlatbed } from "react-bootstrap-icons";
import DataTable from "react-data-table-component";
import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:5000/api" });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("pos-token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const Fournisseurs = () => {

  const [fournisseurs, setFournisseurs] = useState([]);
  const [formDta, setFormDta] = useState({ nom: "", email: "", number: "", address: "" });
  const [editId, setEditId] = useState(null);
  const [filterText, setFilterText] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchFournisseurs();
  }, []);

  const fetchFournisseurs = async () => {
    try {
      const response = await api.get("/fournisseur");
      if (response.data.success) {
        setFournisseurs(response.data.data);
      }
    } catch (error) {
      console.error("Erreur fetchFournisseurs:", error.response?.data || error.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormDta((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    setEditId(null);
    setFormDta({ nom: "", email: "", number: "", address: "" });
    setShowModal(false);
  };

  const handleEdit = (four) => {
    setEditId(four._id);
    setFormDta({
      nom: four.nom,
      email: four.email,
      number: four.number,
      address: four.address,
    });
    setShowModal(true);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (editId) {
        const response = await api.put(`/fournisseur/${editId}`, formDta);
        if (response.data.success) {
          setFournisseurs(fournisseurs.map((f) => f._id === editId ? response.data.data : f));
          handleCancel();
          alert("Fournisseur modifié !");
        }
      } else {
        const response = await api.post("/fournisseur/add", formDta);
        if (response.data.success) {
          setFournisseurs([response.data.data, ...fournisseurs]);
          handleCancel();
          alert("Fournisseur enregistré !");
        }
      }
    } catch (error) {
      console.error("Erreur handleSubmit:", error.response?.data || error.message);
      const msg = error.response?.data?.error || "Une erreur est survenue.";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await api.delete(`/fournisseur/${id}`);
      if (response.data.success) {
        setFournisseurs(fournisseurs.filter((f) => f._id !== id));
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
      name: "Email",
      selector: (row) => row.email,
      sortable: true,
      cell: (row) => <span className="text-muted">{row.email}</span>,
    },
    {
      name: "Téléphone",
      selector: (row) => row.number,
      sortable: true,
      cell: (row) => <span className="text-muted">{row.number}</span>,
    },
    {
      name: "Adresse",
      selector: (row) => row.address,
      sortable: true,
      cell: (row) => <span className="text-muted">{row.address}</span>,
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
              if (window.confirm("Êtes-vous sûr de vouloir supprimer ce fournisseur ?")) {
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

  const filteredData = fournisseurs.filter((f) =>
    f.nom?.toLowerCase().includes(filterText.toLowerCase()) ||
    f.email?.toLowerCase().includes(filterText.toLowerCase()) ||
    f.address?.toLowerCase().includes(filterText.toLowerCase())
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
          <TruckFlatbed className="text-success fs-4" />
          <div>
            <h5 className="mb-0 fw-bold text-success">Fournisseurs</h5>
            <small className="text-muted">Gérer les fournisseurs</small>
          </div>
        </div>
        <Button
          variant="success"
          size="sm"
          className="d-flex align-items-center gap-2"
          onClick={() => { handleCancel(); setShowModal(true); }}
        >
          <PlusCircleFill size={14} />
          Ajouter un fournisseur
        </Button>
      </div>

      <Row>
        <Col xs={12}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom py-2 px-3 d-flex align-items-center justify-content-between flex-wrap gap-2">
              <div className="d-flex align-items-center gap-2">
                <span className="fw-semibold small text-success">Liste des fournisseurs</span>
                <Badge bg="success" pill>{fournisseurs.length}</Badge>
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
                    Aucun fournisseur trouvé.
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
            {editId ? "✏ Modifier le fournisseur" : "Nouveau fournisseur"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="px-4 py-3">
          <Form>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-semibold text-success">Nom</Form.Label>
              <Form.Control
                type="text"
                size="sm"
                placeholder="Ex: Société ABC"
                name="nom"
                value={formDta.nom}
                required
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-semibold text-success">Email</Form.Label>
              <Form.Control
                type="email"
                size="sm"
                placeholder="Ex: nom@gmail.com"
                name="email"
                value={formDta.email}
                required
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-semibold text-success">Téléphone</Form.Label>
              <Form.Control
                type="number"
                size="sm"
                placeholder="Ex: +229 01 90 00 88"
                name="number"
                value={formDta.number}
                required
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-1">
              <Form.Label className="small fw-semibold text-success">Adresse</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                size="sm"
                placeholder="Ex: Cotonou, Bénin"
                name="address"
                value={formDta.address}
                required
                onChange={handleChange}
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

export default Fournisseurs;