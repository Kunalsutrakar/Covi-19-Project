import React, { useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import "./AdminCrud.css";

const initialForm = {
  date: "",
  countryRegion: "",
  confirmed: "",
  deaths: "",
  recovered: "",
  active: "",
  newCases: "",
  newDeaths: "",
  newRecovered: "",
};

function AdminFullGrouped() {
  const [rows, setRows] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [form, setForm] = useState(initialForm);
  const [editingKey, setEditingKey] = useState(null);
  const [originalKey, setOriginalKey] = useState({
    date: "",
    countryRegion: "",
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    fetchRows();
  }, []);

  const fetchRows = async () => {
    try {
      const res = await API.get("/full-grouped");
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error(error);
      alert("Failed to load full grouped data");
    }
  };

  const filteredRows = useMemo(() => {
    const search = searchTerm.toLowerCase();
    return rows.filter(
      (row) =>
        String(row.date ?? "").toLowerCase().includes(search) ||
        String(row.countryRegion ?? "").toLowerCase().includes(search)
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
    setEditingKey(null);
    setOriginalKey({ date: "", countryRegion: "" });
  };

  const handleEdit = (row) => {
    setForm({
      date: row.date ?? "",
      countryRegion: row.countryRegion ?? "",
      confirmed: row.confirmed ?? "",
      deaths: row.deaths ?? "",
      recovered: row.recovered ?? "",
      active: row.active ?? "",
      newCases: row.newCases ?? "",
      newDeaths: row.newDeaths ?? "",
      newRecovered: row.newRecovered ?? "",
    });

    setEditingKey(`${row.date}__${row.countryRegion}`);
    setOriginalKey({
      date: row.date ?? "",
      countryRegion: row.countryRegion ?? "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (date, countryRegion) => {
    if (!window.confirm(`Delete ${countryRegion} on ${date}?`)) return;

    try {
      await API.delete(
        `/full-grouped/${encodeURIComponent(date)}/${encodeURIComponent(
          countryRegion
        )}`
      );
      alert("Deleted successfully");
      fetchRows();

      if (editingKey === `${date}__${countryRegion}`) {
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
      countryRegion: form.countryRegion.trim(),
      confirmed: numOrNull(form.confirmed),
      deaths: numOrNull(form.deaths),
      recovered: numOrNull(form.recovered),
      active: numOrNull(form.active),
      newCases: numOrNull(form.newCases),
      newDeaths: numOrNull(form.newDeaths),
      newRecovered: numOrNull(form.newRecovered),
    };

    try {
      if (!payload.date || !payload.countryRegion) {
        alert("Date and Country Region are required");
        return;
      }

      if (editingKey) {
        await API.put(
          `/full-grouped/${encodeURIComponent(
            originalKey.date
          )}/${encodeURIComponent(originalKey.countryRegion)}`,
          payload
        );
        alert("Updated successfully");
      } else {
        await API.post("/full-grouped", payload);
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
        <h2>Admin Full Grouped</h2>

        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              name="date"
              placeholder="Date"
              value={form.date}
              onChange={handleChange}
              disabled={!!editingKey}
              required
            />
            <input
              name="countryRegion"
              placeholder="Country/Region"
              value={form.countryRegion}
              onChange={handleChange}
              disabled={!!editingKey}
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
            <input
              name="newCases"
              type="number"
              placeholder="New Cases"
              value={form.newCases}
              onChange={handleChange}
            />
            <input
              name="newDeaths"
              type="number"
              placeholder="New Deaths"
              value={form.newDeaths}
              onChange={handleChange}
            />
            <input
              name="newRecovered"
              type="number"
              placeholder="New Recovered"
              value={form.newRecovered}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <button type="submit">{editingKey ? "Update" : "Add"}</button>
            <button type="button" className="cancel-btn" onClick={resetForm}>
              Clear
            </button>
          </div>
        </form>

        <input
          className="search-box"
          placeholder="Search date or country..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Country</th>
                <th>Confirmed</th>
                <th>Deaths</th>
                <th>Recovered</th>
                <th>Active</th>
                <th>New Cases</th>
                <th>New Deaths</th>
                <th>New Recovered</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={`${row.date}-${row.countryRegion}`}>
                  <td>{row.date}</td>
                  <td>{row.countryRegion}</td>
                  <td>{row.confirmed}</td>
                  <td>{row.deaths}</td>
                  <td>{row.recovered}</td>
                  <td>{row.active}</td>
                  <td>{row.newCases}</td>
                  <td>{row.newDeaths}</td>
                  <td>{row.newRecovered}</td>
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
                        onClick={() =>
                          handleDelete(row.date, row.countryRegion)
                        }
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

export default AdminFullGrouped;