import React, { useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import "./AdminCrud.css";

const initialForm = {
  countryRegion: "",
  continent: "",
  population: "",
  totalCases: "",
  newCases: "",
  totalDeaths: "",
  newDeaths: "",
  totalRecovered: "",
  newRecovered: "",
  activeCases: "",
  seriousCritical: "",
  totalCasesPer1MPop: "",
  deathsPer1MPop: "",
  totalTests: "",
  testsPer1MPop: "",
  whoRegion: "",
};

function AdminWorldometer() {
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
      const res = await API.get("/worldometer-data");
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error(error);
      alert("Failed to load worldometer data");
    }
  };

  const filteredRows = useMemo(() => {
    const search = searchTerm.toLowerCase();
    return rows.filter(
      (row) =>
        String(row.countryRegion ?? "").toLowerCase().includes(search) ||
        String(row.continent ?? "").toLowerCase().includes(search) ||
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
      countryRegion: row.countryRegion ?? "",
      continent: row.continent ?? "",
      population: row.population ?? "",
      totalCases: row.totalCases ?? "",
      newCases: row.newCases ?? "",
      totalDeaths: row.totalDeaths ?? "",
      newDeaths: row.newDeaths ?? "",
      totalRecovered: row.totalRecovered ?? "",
      newRecovered: row.newRecovered ?? "",
      activeCases: row.activeCases ?? "",
      seriousCritical: row.seriousCritical ?? "",
      totalCasesPer1MPop: row.totalCasesPer1MPop ?? "",
      deathsPer1MPop: row.deathsPer1MPop ?? "",
      totalTests: row.totalTests ?? "",
      testsPer1MPop: row.testsPer1MPop ?? "",
      whoRegion: row.whoRegion ?? "",
    });
    setEditingId(row.countryRegion);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete ${id}?`)) return;
    try {
      await API.delete(`/worldometer-data/${encodeURIComponent(id)}`);
      fetchRows();
      if (editingId === id) resetForm();
    } catch (error) {
      console.error(error);
      alert("Failed to delete");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      countryRegion: form.countryRegion.trim(),
      continent: form.continent,
      population: form.population === "" ? null : Number(form.population),
      totalCases: form.totalCases === "" ? null : Number(form.totalCases),
      newCases: form.newCases,
      totalDeaths: form.totalDeaths === "" ? null : Number(form.totalDeaths),
      newDeaths: form.newDeaths,
      totalRecovered: form.totalRecovered === "" ? null : Number(form.totalRecovered),
      newRecovered: form.newRecovered,
      activeCases: form.activeCases === "" ? null : Number(form.activeCases),
      seriousCritical: form.seriousCritical === "" ? null : Number(form.seriousCritical),
      totalCasesPer1MPop: form.totalCasesPer1MPop === "" ? null : Number(form.totalCasesPer1MPop),
      deathsPer1MPop: form.deathsPer1MPop === "" ? null : Number(form.deathsPer1MPop),
      totalTests: form.totalTests === "" ? null : Number(form.totalTests),
      testsPer1MPop: form.testsPer1MPop === "" ? null : Number(form.testsPer1MPop),
      whoRegion: form.whoRegion,
    };

    try {
      if (editingId) {
        await API.put(`/worldometer-data/${encodeURIComponent(editingId)}`, payload);
        alert("Updated successfully");
      } else {
        await API.post("/worldometer-data", payload);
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
        <h2>Admin Worldometer</h2>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <input name="countryRegion" placeholder="Country/Region" value={form.countryRegion} onChange={handleChange} disabled={!!editingId} required />
            <input name="continent" placeholder="Continent" value={form.continent} onChange={handleChange} />
            <input name="population" type="number" placeholder="Population" value={form.population} onChange={handleChange} />
            <input name="totalCases" type="number" placeholder="Total Cases" value={form.totalCases} onChange={handleChange} />
            <input name="newCases" placeholder="New Cases" value={form.newCases} onChange={handleChange} />
            <input name="totalDeaths" type="number" placeholder="Total Deaths" value={form.totalDeaths} onChange={handleChange} />
            <input name="newDeaths" placeholder="New Deaths" value={form.newDeaths} onChange={handleChange} />
            <input name="totalRecovered" type="number" placeholder="Total Recovered" value={form.totalRecovered} onChange={handleChange} />
            <input name="newRecovered" placeholder="New Recovered" value={form.newRecovered} onChange={handleChange} />
            <input name="activeCases" type="number" placeholder="Active Cases" value={form.activeCases} onChange={handleChange} />
            <input name="seriousCritical" type="number" placeholder="Serious Critical" value={form.seriousCritical} onChange={handleChange} />
            <input name="totalCasesPer1MPop" type="number" step="any" placeholder="Total Cases/1M Pop" value={form.totalCasesPer1MPop} onChange={handleChange} />
            <input name="deathsPer1MPop" type="number" step="any" placeholder="Deaths/1M Pop" value={form.deathsPer1MPop} onChange={handleChange} />
            <input name="totalTests" type="number" placeholder="Total Tests" value={form.totalTests} onChange={handleChange} />
            <input name="testsPer1MPop" type="number" step="any" placeholder="Tests/1M Pop" value={form.testsPer1MPop} onChange={handleChange} />
            <input name="whoRegion" placeholder="WHO Region" value={form.whoRegion} onChange={handleChange} />
          </div>
          <div className="form-actions">
            <button type="submit">{editingId ? "Update" : "Add"}</button>
            <button type="button" className="cancel-btn" onClick={resetForm}>Clear</button>
          </div>
        </form>

        <input className="search-box" placeholder="Search country, continent..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Country</th>
                <th>Continent</th>
                <th>Total Cases</th>
                <th>Total Deaths</th>
                <th>Total Recovered</th>
                <th>WHO Region</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.countryRegion}>
                  <td>{row.countryRegion}</td>
                  <td>{row.continent}</td>
                  <td>{row.totalCases}</td>
                  <td>{row.totalDeaths}</td>
                  <td>{row.totalRecovered}</td>
                  <td>{row.whoRegion}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="edit-btn" onClick={() => handleEdit(row)}>Edit</button>
                      <button className="delete-btn" onClick={() => handleDelete(row.countryRegion)}>Delete</button>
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

export default AdminWorldometer;