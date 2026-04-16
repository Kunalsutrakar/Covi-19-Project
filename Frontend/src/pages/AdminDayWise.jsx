import React, { useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import "./AdminCrud.css";

const initialForm = {
  date: "",
  confirmed: "",
  deaths: "",
  recovered: "",
  active: "",
};

function AdminDayWise() {
  const [rows, setRows] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    fetchRows();
  }, []);

  const fetchRows = async () => {
    try {
      const res = await API.get("/day-wise");
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error(error);
      alert("Failed to load day-wise data");
    }
  };

  const filteredRows = useMemo(() => {
    const search = searchTerm.toLowerCase();
    return rows.filter(
      (row) =>
        String(row.date ?? "").toLowerCase().includes(search) ||
        String(row.confirmed ?? "").toLowerCase().includes(search) ||
        String(row.deaths ?? "").toLowerCase().includes(search) ||
        String(row.recovered ?? "").toLowerCase().includes(search) ||
        String(row.active ?? "").toLowerCase().includes(search)
    );
  }, [rows, searchTerm]);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleEdit = (row) => {
    setForm({
      date: row.date ?? "",
      confirmed: row.confirmed ?? "",
      deaths: row.deaths ?? "",
      recovered: row.recovered ?? "",
      active: row.active ?? "",
    });
    setEditingId(row.date);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (date) => {
    if (!window.confirm(`Delete row with date ${date}?`)) return;

    try {
      await API.delete(`/day-wise/${encodeURIComponent(date)}`);
      alert("Deleted successfully");
      fetchRows();

      if (editingId === date) {
        resetForm();
      }
    } catch (error) {
      console.error(error);
      alert("Failed to delete");
    }
  };

  const numOrNull = (value) => (value === "" ? null : Number(value));

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      date: form.date.trim(),
      confirmed: numOrNull(form.confirmed),
      deaths: numOrNull(form.deaths),
      recovered: numOrNull(form.recovered),
      active: numOrNull(form.active),
    };

    try {
      if (!payload.date) {
        alert("Date is required");
        return;
      }

      if (editingId) {
        await API.put(`/day-wise/${encodeURIComponent(editingId)}`, payload);
        alert("Updated successfully");
      } else {
        await API.post("/day-wise", payload);
        alert("Added successfully");
      }

      resetForm();
      fetchRows();
    } catch (error) {
      console.error(error);
      alert("Failed to save");
    }
  };

  return (
    <div className="admin-page-wrap">
      <div className="admin-card-wrap">
        <h2>Admin Day Wise</h2>

        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              name="date"
              placeholder="Date"
              value={form.date}
              onChange={handleChange}
              disabled={!!editingId}
              required
            />
            <input
              name="confirmed"
              type="number"
              placeholder="Confirmed"
              value={form.confirmed}
              onChange={handleChange}
            />
            <input
              name="deaths"
              type="number"
              placeholder="Deaths"
              value={form.deaths}
              onChange={handleChange}
            />
            <input
              name="recovered"
              type="number"
              placeholder="Recovered"
              value={form.recovered}
              onChange={handleChange}
            />
            <input
              name="active"
              type="number"
              placeholder="Active"
              value={form.active}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <button type="submit">{editingId ? "Update" : "Add"}</button>
            <button type="button" className="cancel-btn" onClick={resetForm}>
              Clear
            </button>
          </div>
        </form>

        <input
          className="search-box"
          placeholder="Search date, confirmed, deaths..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Confirmed</th>
                <th>Deaths</th>
                <th>Recovered</th>
                <th>Active</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.date}>
                  <td>{row.date}</td>
                  <td>{row.confirmed}</td>
                  <td>{row.deaths}</td>
                  <td>{row.recovered}</td>
                  <td>{row.active}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        type="button"
                        className="edit-btn"
                        onClick={() => handleEdit(row)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() => handleDelete(row.date)}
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
      </div>
    </div>
  );
}

export default AdminDayWise;