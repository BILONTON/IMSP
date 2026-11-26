import { useState, useEffect } from "react";
import { Row, Col, Card, Form, Button, Badge } from "react-bootstrap";
import { PeopleFill, PlusCircleFill, PencilFill, ToggleOn, ToggleOff } from "react-bootstrap-icons";
import DataTable from "react-data-table-component";
import axios from "axios";

const Users = () => {

  const [formDta, setFormDta] = useState({ name: "", email: "", password: "", address: "", role: "" });
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [filterText, setFilterText] = useState("");
  const [loading, setLoading] = useState(false);

  const headers = { Authorization: `Bearer ${localStorage.getItem("pos-token")}` };

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/user", { headers });
      if (response.data.success) {
        setUsers(response.data.data);
      }
    } catch (error) {
      console.error("Erreur fetchUsers:", error.response?.data || error.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormDta((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editId) {
        const response = await axios.put(`http://localhost:5000/api/user/${editId}`, formDta, { headers });
        if (response.data.success) {
          setUsers(users.map((u) => u._id === editId ? response.data.data : u));
          handleCancel();
          alert("Utilisateur modifié !");
        }
      } else {
        const response = await axios.post("http://localhost:5000/api/user/add", formDta, { headers });
        if (response.data.success) {
          setUsers([response.data.data, ...users]);
          handleCancel();
          alert("Utilisateur enregistré !");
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
    setFormDta({ name: "", email: "", password: "", address: "", role: "" });
  };

  const handleEdit = (user) => {
    setEditId(user._id);
    setFormDta({
      name: user.name || "",
      email: user.email || "",
      password: "",
      address: user.address || "",
      role: user.role || "",
    });
  };

  const handleToggle = async (id, actif) => {
    const msg = actif ? "Voulez-vous désactiver cet utilisateur ?" : "Voulez-vous activer cet utilisateur ?";
    if (!window.confirm(msg)) return;
    try {
      const response = await axios.patch(`http://localhost:5000/api/user/${id}/toggle`, {}, { headers });
      if (response.data.success) {
        setUsers(users.map((u) => u._id === id ? response.data.data : u));
      }
    } catch (error) {
      console.error("Erreur handleToggle:", error.response?.data || error.message);
      alert(error.response?.data?.error || "Erreur lors de la modification.");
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
      selector: (row) => row.name,
      sortable: true,
      cell: (row) => <span className="fw-medium">{row.name}</span>,
    },
    {
      name: "Email",
      selector: (row) => row.email,
      sortable: true,
      cell: (row) => <span className="text-muted">{row.email}</span>,
    },
    {
      name: "Adresse",
      selector: (row) => row.address,
      sortable: true,
      cell: (row) => <span className="text-muted">{row.address}</span>,
    },
    {
      name: "Rôle",
      selector: (row) => row.role,
      sortable: true,
      cell: (row) => <span className="text-muted">{row.role}</span>,
    },
    {
      name: "Statut",
      selector: (row) => row.actif,
      sortable: true,
      cell: (row) => (
        <Badge bg={row.actif ? "success" : "secondary"} pill>
          {row.actif ? "Actif" : "Inactif"}
        </Badge>
      ),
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
            variant={row.actif ? "outline-warning" : "outline-secondary"}
            size="sm"
            className="py-0 px-2"
            onClick={() => handleToggle(row._id, row.actif)}
          >
            {row.actif ? <ToggleOn size={14} /> : <ToggleOff size={14} />}
          </Button>
        </div>
      ),
    },
  ];

  const filteredData = users.filter((u) =>
    u.name?.toLowerCase().includes(filterText.toLowerCase()) ||
    u.email?.toLowerCase().includes(filterText.toLowerCase()) ||
    u.role?.toLowerCase().includes(filterText.toLowerCase())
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
        <PeopleFill className="text-success fs-4" />
        <div>
          <h5 className="mb-0 fw-bold text-success">Utilisateurs</h5>
          <small className="text-muted">Gérer les utilisateurs</small>
        </div>
      </div>

      <Row className="g-4 align-items-start">

        <Col xs={12} md={5} lg={4}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-success text-white py-2 px-3">
              <span className="fw-semibold small">
                {editId ? "✏ Modifier l'utilisateur" : "Nouvel utilisateur"}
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
                    placeholder="Ex: Jean Dupont"
                    name="name"
                    value={formDta.name}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-semibold text-success">Email</Form.Label>
                  <Form.Control
                    type="email"
                    size="sm"
                    required
                    placeholder="Ex: jean@email.com"
                    name="email"
                    // readOnly
                    value={formDta.email}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-semibold text-success">Mot de passe</Form.Label>
                  <Form.Control
                    type="password"
                    size="sm"
                    required={!editId}
                    placeholder={editId ? "Laisser vide pour ne pas changer" : "Mot de passe"}
                    name="password"
                    value={formDta.password}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-semibold text-success">Adresse</Form.Label>
                  <Form.Control
                    type="text"
                    size="sm"
                    placeholder="Ex: Cotonou, Bénin"
                    name="address"
                    value={formDta.address}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="small fw-semibold text-success">Rôle</Form.Label>
                  <Form.Select
                    size="sm"
                    required
                    name="role"
                    value={formDta.role}
                    onChange={handleChange}
                  >
                    <option value="">-- Sélectionner un rôle --</option>
                    <option value="admin">Admin</option>
                    <option value="personnel">Personnel</option>
                  </Form.Select>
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
                <span className="fw-semibold small text-success">Liste des utilisateurs</span>
                <Badge bg="success" pill>{users.length}</Badge>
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
                    Aucun utilisateur trouvé.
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

export default Users;