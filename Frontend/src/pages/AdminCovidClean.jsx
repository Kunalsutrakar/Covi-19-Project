/* eslint-disable react-hooks/immutability */
import React, { useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import "./AdminCrud.css";

const initialForm = {
  id: "",
  provinceState: "",
  countryRegion: "",
  lat: "",
  lon: "",
  date: "",
  confirmed: "",
  deaths: "",
  recovered: "",
  active: "",
  whoRegion: "",
};

function AdminCovidClean() {
  const [rows, setRows] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchRows();
  }, []);

  const fetchRows = async () => {
    try {
      const res = await API.get("/covid-clean-complete");
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error(error);
      alert("Failed to load covid clean data");
    }
  };

  const filteredRows = useMemo(() => {
    const search = searchTerm.toLowerCase();
    return rows.filter(
      (row) =>
        String(row.countryRegion ?? "").toLowerCase().includes(search) ||
        String(row.provinceState ?? "").toLowerCase().includes(search) ||
        String(row.date ?? "").toLowerCase().includes(search) ||
        String(row.whoRegion ?? "").toLowerCase().includes(search)
    );
  }, [rows, searchTerm]);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleEdit = (row) => {
    setForm({
      id: row.id ?? "",
      provinceState: row.provinceState ?? "",
      countryRegion: row.countryRegion ?? "",
      lat: row.lat ?? "",
      lon: row.lon ?? "",
      date: row.date ?? "",
      confirmed: row.confirmed ?? "",
      deaths: row.deaths ?? "",
      recovered: row.recovered ?? "",
      active: row.active ?? "",
      whoRegion: row.whoRegion ?? "",
    });
    setEditingId(row.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete row id ${id}?`)) return;
    try {
      await API.delete(`/covid-clean-complete/${id}`);
      fetchRows();
      if (editingId === id) resetForm();
    } catch (error) {
      console.error(error);
      alert("Failed to delete");
    }
  };

  const numOrNull = (v) => (v === "" ? null : Number(v));

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      id: numOrNull(form.id),
      provinceState: form.provinceState,
      countryRegion: form.countryRegion,
      lat: numOrNull(form.lat),
      lon: numOrNull(form.lon),
      date: form.date,
      confirmed: numOrNull(form.confirmed),
      deaths: numOrNull(form.deaths),
      recovered: numOrNull(form.recovered),
      active: numOrNull(form.active),
      whoRegion: form.whoRegion,
    };

    try {
      if (editingId) {
        await API.put(`/covid-clean-complete/${editingId}`, payload);
        alert("Updated successfully");
      } else {
        await API.post("/covid-clean-complete", payload);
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
        <h2>Admin Covid Clean</h2>

        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <input name="id" type="number" placeholder="ID" value={form.id} onChange={handleChange} disabled={!!editingId} required />
            <input name="provinceState" placeholder="Province/State" value={form.provinceState} onChange={handleChange} />
            <input name="countryRegion" placeholder="Country/Region" value={form.countryRegion} onChange={handleChange} />
            <input name="lat" type="number" step="any" placeholder="Latitude" value={form.lat} onChange={handleChange} />
            <input name="lon" type="number" step="any" placeholder="Longitude" value={form.lon} onChange={handleChange} />
            <input name="date" placeholder="Date" value={form.date} onChange={handleChange} />
            <input name="confirmed" type="number" placeholder="Confirmed" value={form.confirmed} onChange={handleChange} />
            <input name="deaths" type="number" placeholder="Deaths" value={form.deaths} onChange={handleChange} />
            <input name="recovered" type="number" placeholder="Recovered" value={form.recovered} onChange={handleChange} />
            <input name="active" type="number" placeholder="Active" value={form.active} onChange={handleChange} />
            <input name="whoRegion" placeholder="WHO Region" value={form.whoRegion} onChange={handleChange} />
          </div>

          <div className="form-actions">
            <button type="submit">{editingId ? "Update" : "Add"}</button>
            <button type="button" className="cancel-btn" onClick={resetForm}>Clear</button>
          </div>
        </form>

        <input className="search-box" placeholder="Search country, province, date..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Country</th>
                <th>Province</th>
                <th>Date</th>
                <th>Confirmed</th>
                <th>Deaths</th>
                <th>Recovered</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.id}>
                  <td>{row.id}</td>
                  <td>{row.countryRegion}</td>
                  <td>{row.provinceState}</td>
                  <td>{row.date}</td>
                  <td>{row.confirmed}</td>
                  <td>{row.deaths}</td>
                  <td>{row.recovered}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="edit-btn" onClick={() => handleEdit(row)}>Edit</button>
                      <button className="delete-btn" onClick={() => handleDelete(row.id)}>Delete</button>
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

export default AdminCovidClean;