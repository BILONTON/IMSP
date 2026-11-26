import { useState, useEffect } from "react";
import { Row, Col, Card, Form, Button, Badge } from "react-bootstrap";
import { TagsFill, PlusCircleFill, TrashFill, PencilFill } from "react-bootstrap-icons";
import DataTable from "react-data-table-component";
import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:5000/api" });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("pos-token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const Categories = () => {

  const [categories, setCategories] = useState([]);
  const [nom, setNom] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);
  const [filterText, setFilterText] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editId) {
        const response = await api.put(`/categorie/${editId}`, { nom, description });
        if (response.data.success) {
          setCategories(categories.map((c) => c._id === editId ? response.data.data : c));
          handleCancel();
          alert("Catégorie modifiée !");
        }
      } else {
        const response = await api.post("/categorie/add", { nom, description });
        if (response.data.success) {
          setCategories([response.data.data, ...categories]);
          setNom("");
          setDescription("");
          alert("Catégorie enregistrée !");
        }
      }
    } catch (error) {
      console.error("Erreur handleSubmit:", error.response?.data || error.message);
      alert(error.response?.data?.error || "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setEditId(null);
    setNom("");
    setDescription("");
  };

  const handleEdit = (cat) => {
    setEditId(cat._id);
    setNom(cat.nom);
    setDescription(cat.description);
  };

  const handleDelete = async (id) => {
    try {
      const response = await api.delete(`/categorie/${id}`);
      if (response.data.success) {
        setCategories(categories.filter((c) => c._id !== id));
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
              if (window.confirm("Êtes-vous sûr de vouloir supprimer cette catégorie ?")) {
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

  const filteredData = categories.filter((cat) =>
    cat.nom?.toLowerCase().includes(filterText.toLowerCase()) ||
    cat.description?.toLowerCase().includes(filterText.toLowerCase())
  );

  const customStyles = {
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
        <TagsFill className="text-success fs-4" />
        <div>
          <h5 className="mb-0 fw-bold text-success">Catégories</h5>
          <small className="text-muted">Gérer les catégories de produits</small>
        </div>
      </div>

      <Row className="g-4 align-items-start">

        <Col xs={12} md={5} lg={4}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-success text-white py-2 px-3">
              <span className="fw-semibold small">
                {editId ? "✏ Modifier la catégorie" : "Nouvelle catégorie"}
              </span>
            </Card.Header>
            <Card.Body className="p-3">
              <Form onSubmit={handleSubmit}>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-semibold text-success">Nom</Form.Label>
                  <Form.Control
                    type="text"
                    size="sm"
                    required
                    placeholder="Ex: Informatique"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="small fw-semibold text-success">Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    size="sm"
                    required
                    placeholder="Décrivez la catégorie..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </Form.Group>

                <div className="d-flex gap-2">
                  <Button
                    type="submit"
                    variant="success"
                    size="sm"
                    className="flex-grow-1 d-flex align-items-center justify-content-center gap-1"
                    disabled={loading}
                  >
                    <PlusCircleFill size={13} />
                    {loading ? "En cours..." : editId ? "Modifier" : "Ajouter"}
                  </Button>
                  {editId && (
                    <Button variant="outline-secondary" size="sm" onClick={handleCancel}>
                      Annuler
                    </Button>
                  )}
                </div>

              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} md={7} lg={8}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom py-2 px-3 d-flex align-items-center justify-content-between flex-wrap gap-2">
              <div className="d-flex align-items-center gap-2">
                <span className="fw-semibold small text-success">Liste des catégories</span>
                <Badge bg="success" pill>{categories.length}</Badge>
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
                    Aucune catégorie trouvée.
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

export default Categories;