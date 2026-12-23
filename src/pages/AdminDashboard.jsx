import React, { useEffect, useState } from "react";

function AdminDashboard() {
  const handleLogout = () => {
  localStorage.removeItem("isAdmin");
  window.location.href = "/admin/login";
};
  const [resources, setResources] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Women's Rights");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);

  // Load saved resources
  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("resources") || "[]"
    );
    setResources(Array.isArray(saved) ? saved : []);
  }, []);

  // Save resources in localStorage
  const saveResources = (updatedResources) => {
    localStorage.setItem(
      "resources",
      JSON.stringify(updatedResources)
    );

    setResources(updatedResources);

    window.dispatchEvent(new Event("resourcesUpdated"));
  };

  // Add or update resource
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please enter title and description.");
      return;
    }

    if (editId !== null) {
      const updatedResources = resources.map((item) =>
        item.id === editId
          ? { ...item, title, category, description }
          : item
      );

      saveResources(updatedResources);
      alert("Resource updated successfully!");
    } else {
      const newResource = {
        id: Date.now(),
        title: title.trim(),
        category,
        description: description.trim()
      };

      saveResources([...resources, newResource]);
      alert("Resource added successfully!");
    }

    clearForm();
  };

  // Edit resource
  const handleEdit = (resource) => {
    setEditId(resource.id);
    setTitle(resource.title);
    setCategory(resource.category);
    setDescription(resource.description);
  };

  // Delete resource
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this resource?"
    );

    if (!confirmDelete) return;

    const updatedResources = resources.filter(
      (item) => item.id !== id
    );

    saveResources(updatedResources);

    if (editId === id) {
      clearForm();
    }

    alert("Resource deleted successfully!");
  };

  // Clear form
  const clearForm = () => {
    setTitle("");
    setCategory("Women's Rights");
    setDescription("");
    setEditId(null);
  };

  return (
    <div style={styles.container}>
      <h1>Admin Dashboard</h1>
      <button onClick={handleLogout}>
  Logout
</button>
      <p>Manage Women Support Resources</p>

      <div style={styles.formBox}>
        <h2>
          {editId !== null ? "Edit Resource" : "Add New Resource"}
        </h2>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Resource Title</label>
          <input
            type="text"
            placeholder="Enter resource title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={styles.input}
            required
          />

          <label style={styles.label}>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={styles.input}
          >
            <option value="Women's Rights">Women's Rights</option>
            <option value="Scheme">Scheme</option>
            <option value="Helpline">Helpline</option>
            <option value="Organization">Organization</option>
          </select>

          <label style={styles.label}>Description</label>
          <textarea
            placeholder="Enter resource description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={styles.textarea}
            required
          />

          <button type="submit" style={styles.addButton}>
            {editId !== null ? "Update Resource" : "Add Resource"}
          </button>

          {editId !== null && (
            <button
              type="button"
              onClick={clearForm}
              style={styles.cancelButton}
            >
              Cancel Edit
            </button>
          )}
        </form>
      </div>

      <div style={styles.listBox}>
        <h2>Manage Resources</h2>

        {resources.length === 0 ? (
          <p>No resources added yet.</p>
        ) : (
          resources.map((resource) => (
            <div key={resource.id} style={styles.card}>
              <h3>{resource.title}</h3>
              <p><strong>Category:</strong> {resource.category}</p>
              <p>{resource.description}</p>

              <button
                onClick={() => handleEdit(resource)}
                style={styles.editButton}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(resource.id)}
                style={styles.deleteButton}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "30px 20px",
    textAlign: "center",
    boxSizing: "border-box"
  },
  formBox: {
    maxWidth: "550px",
    margin: "25px auto",
    padding: "25px",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.08)",
    textAlign: "left"
  },
  label: {
    display: "block",
    marginTop: "15px",
    marginBottom: "6px",
    fontWeight: "bold"
  },
  input: {
    width: "100%",
    padding: "12px",
    boxSizing: "border-box",
    borderRadius: "6px",
    border: "1px solid #aaa",
    marginBottom: "10px"
  },
  textarea: {
    width: "100%",
    minHeight: "100px",
    padding: "12px",
    boxSizing: "border-box",
    borderRadius: "6px",
    border: "1px solid #aaa"
  },
  addButton: {
    marginTop: "15px",
    padding: "12px 20px",
    background: "#287a45",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },
  cancelButton: {
    marginLeft: "10px",
    padding: "12px 20px",
    background: "#666",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },
  listBox: {
    maxWidth: "800px",
    margin: "30px auto"
  },
  card: {
    padding: "18px",
    margin: "15px 0",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.08)",
    textAlign: "left"
  },
  editButton: {
    padding: "9px 18px",
    marginRight: "10px",
    background: "#2563a6",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  deleteButton: {
    padding: "9px 18px",
    background: "#c0392b",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default AdminDashboard;