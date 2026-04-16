import React, { useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import "./AdminCountries.css";

const initialForm = {
  country: "",
  confirmed: "",
  deaths: "",
  recovered: "",
  active: "",
  latitude: "",
  longitude: "",
};

function AdminCountries() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    try {
      const res = await API.get("/countries");
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error fetching countries:", error);
      alert("Failed to load countries data");
    } finally {
      setLoading(false);
    }
  };

  const filteredRows = useMemo(() => {
    const search = searchTerm.toLowerCase();

    return rows.filter((row) => {
      return (
        String(row.country ?? "").toLowerCase().includes(search) ||
        String(row.confirmed ?? "").toLowerCase().includes(search) ||
        String(row.deaths ?? "").toLowerCase().includes(search) ||
        String(row.recovered ?? "").toLowerCase().includes(search) ||
        String(row.active ?? "").toLowerCase().includes(search)
      );
    });
  }, [rows, searchTerm]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleEdit = (row) => {
    setForm({
      country: row.country ?? "",
      confirmed: row.confirmed ?? "",
      deaths: row.deaths ?? "",
      recovered: row.recovered ?? "",
      active: row.active ?? "",
      latitude: row.latitude ?? "",
      longitude: row.longitude ?? "",
    });
    setEditingId(row.country);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (country) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${country}?`
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/countries/${encodeURIComponent(country)}`);
      alert("Deleted successfully");
      fetchCountries();
      if (editingId === country) {
        resetForm();
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete country");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = {
      country: form.country.trim(),
      confirmed: form.confirmed === "" ? null : Number(form.confirmed),
      deaths: form.deaths === "" ? null : Number(form.deaths),
      recovered: form.recovered === "" ? null : Number(form.recovered),
      active: form.active === "" ? null : Number(form.active),
      latitude: form.latitude === "" ? null : Number(form.latitude),
      longitude: form.longitude === "" ? null : Number(form.longitude),
    };

    try {
      if (!payload.country) {
        alert("Country is required");
        setSubmitting(false);
        return;
      }

      if (editingId) {
        await API.put(`/countries/${encodeURIComponent(editingId)}`, payload);
        alert("Country updated successfully");
      } else {
        await API.post("/countries", payload);
        alert("Country added successfully");
      }

      resetForm();
      fetchCountries();
    } catch (error) {
      console.error("Submit error:", error);
      alert("Failed to save country data");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-countries-page">
      <div className="admin-countries-card">
        <div className="admin-countries-header">
          <h2>Admin Countries</h2>
          <p>Add, update, and delete country records.</p>
        </div>

        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              type="text"
              name="country"
              placeholder="Country"
              value={form.country}
              onChange={handleChange}
              disabled={!!editingId}
              required
            />

            <input
              type="number"
              name="confirmed"
              placeholder="Confirmed"
              value={form.confirmed}
              onChange={handleChange}
            />

            <input
              type="number"
              name="deaths"
              placeholder="Deaths"
              value={form.deaths}
              onChange={handleChange}
            />

            <input
              type="number"
              name="recovered"
              placeholder="Recovered"
              value={form.recovered}
              onChange={handleChange}
            />

            <input
              type="number"
              name="active"
              placeholder="Active"
              value={form.active}
              onChange={handleChange}
            />

            <input
              type="number"
              step="any"
              name="latitude"
              placeholder="Latitude"
              value={form.latitude}
              onChange={handleChange}
            />

            <input
              type="number"
              step="any"
              name="longitude"
              placeholder="Longitude"
              value={form.longitude}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <button type="submit" disabled={submitting}>
              {submitting
                ? "Saving..."
                : editingId
                ? "Update Country"
                : "Add Country"}
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={resetForm}
              disabled={submitting}
            >
              Clear
            </button>
          </div>
        </form>

        <div className="admin-toolbar">
          <input
            type="text"
            className="search-box"
            placeholder="Search country..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {loading ? (
          <p className="message-text">Loading...</p>
        ) : filteredRows.length === 0 ? (
          <p className="message-text">No data found</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Country</th>
                  <th>Confirmed</th>
                  <th>Deaths</th>
                  <th>Recovered</th>
                  <th>Active</th>
                  <th>Latitude</th>
                  <th>Longitude</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((row, index) => (
                  <tr key={row.country || index}>
                    <td>{row.country ?? "N/A"}</td>
                    <td>{row.confirmed ?? "N/A"}</td>
                    <td>{row.deaths ?? "N/A"}</td>
                    <td>{row.recovered ?? "N/A"}</td>
                    <td>{row.active ?? "N/A"}</td>
                    <td>{row.latitude ?? "N/A"}</td>
                    <td>{row.longitude ?? "N/A"}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(row)}
                        >
                          Edit
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(row.country)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminCountries;