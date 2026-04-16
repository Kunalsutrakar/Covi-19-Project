import React, { useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import "./AdminCrud.css";

const initialForm = {
  countryRegion: "",
  confirmed: "",
  deaths: "",
  recovered: "",
  active: "",
  newCases: "",
  newDeaths: "",
  newRecovered: "",
  deathsPer100Cases: "",
  recoveredPer100Cases: "",
  deathsPer100Recovered: "",
  confirmedLastWeek: "",
  oneWeekChange: "",
  oneWeekPercentIncrease: "",
  whoRegion: "",
};

function AdminLatest() {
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
      const res = await API.get("/country-wise-latest");
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error(error);
      alert("Failed to load latest data");
    }
  };

  const filteredRows = useMemo(() => {
    const search = searchTerm.toLowerCase();
    return rows.filter(
      (row) =>
        String(row.countryRegion ?? "").toLowerCase().includes(search) ||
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
      confirmed: row.confirmed ?? "",
      deaths: row.deaths ?? "",
      recovered: row.recovered ?? "",
      active: row.active ?? "",
      newCases: row.newCases ?? "",
      newDeaths: row.newDeaths ?? "",
      newRecovered: row.newRecovered ?? "",
      deathsPer100Cases: row.deathsPer100Cases ?? "",
      recoveredPer100Cases: row.recoveredPer100Cases ?? "",
      deathsPer100Recovered: row.deathsPer100Recovered ?? "",
      confirmedLastWeek: row.confirmedLastWeek ?? "",
      oneWeekChange: row.oneWeekChange ?? "",
      oneWeekPercentIncrease: row.oneWeekPercentIncrease ?? "",
      whoRegion: row.whoRegion ?? "",
    });
    setEditingId(row.countryRegion);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete ${id}?`)) return;
    try {
      await API.delete(`/country-wise-latest/${encodeURIComponent(id)}`);
      fetchRows();
      if (editingId === id) resetForm();
    } catch (error) {
      console.error(error);
      alert("Failed to delete");
    }
  };

  const numOrNull = (value) => (value === "" ? null : Number(value));

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      countryRegion: form.countryRegion.trim(),
      confirmed: numOrNull(form.confirmed),
      deaths: numOrNull(form.deaths),
      recovered: numOrNull(form.recovered),
      active: numOrNull(form.active),
      newCases: numOrNull(form.newCases),
      newDeaths: numOrNull(form.newDeaths),
      newRecovered: numOrNull(form.newRecovered),
      deathsPer100Cases: numOrNull(form.deathsPer100Cases),
      recoveredPer100Cases: numOrNull(form.recoveredPer100Cases),
      deathsPer100Recovered: numOrNull(form.deathsPer100Recovered),
      confirmedLastWeek: numOrNull(form.confirmedLastWeek),
      oneWeekChange: numOrNull(form.oneWeekChange),
      oneWeekPercentIncrease: numOrNull(form.oneWeekPercentIncrease),
      whoRegion: form.whoRegion,
    };

    try {
      if (editingId) {
        await API.put(`/country-wise-latest/${encodeURIComponent(editingId)}`, payload);
        alert("Updated successfully");
      } else {
        await API.post("/country-wise-latest", payload);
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
        <h2>Admin Latest</h2>

        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <input name="countryRegion" placeholder="Country/Region" value={form.countryRegion} onChange={handleChange} disabled={!!editingId} required />
            <input name="confirmed" type="number" placeholder="Confirmed" value={form.confirmed} onChange={handleChange} />
            <input name="deaths" type="number" placeholder="Deaths" value={form.deaths} onChange={handleChange} />
            <input name="recovered" type="number" placeholder="Recovered" value={form.recovered} onChange={handleChange} />
            <input name="active" type="number" placeholder="Active" value={form.active} onChange={handleChange} />
            <input name="newCases" type="number" placeholder="New Cases" value={form.newCases} onChange={handleChange} />
            <input name="newDeaths" type="number" placeholder="New Deaths" value={form.newDeaths} onChange={handleChange} />
            <input name="newRecovered" type="number" placeholder="New Recovered" value={form.newRecovered} onChange={handleChange} />
            <input name="deathsPer100Cases" type="number" step="any" placeholder="Deaths / 100 Cases" value={form.deathsPer100Cases} onChange={handleChange} />
            <input name="recoveredPer100Cases" type="number" step="any" placeholder="Recovered / 100 Cases" value={form.recoveredPer100Cases} onChange={handleChange} />
            <input name="deathsPer100Recovered" type="number" step="any" placeholder="Deaths / 100 Recovered" value={form.deathsPer100Recovered} onChange={handleChange} />
            <input name="confirmedLastWeek" type="number" placeholder="Confirmed Last Week" value={form.confirmedLastWeek} onChange={handleChange} />
            <input name="oneWeekChange" type="number" placeholder="1 Week Change" value={form.oneWeekChange} onChange={handleChange} />
            <input name="oneWeekPercentIncrease" type="number" step="any" placeholder="1 Week % Increase" value={form.oneWeekPercentIncrease} onChange={handleChange} />
            <input name="whoRegion" placeholder="WHO Region" value={form.whoRegion} onChange={handleChange} />
          </div>

          <div className="form-actions">
            <button type="submit">{editingId ? "Update" : "Add"}</button>
            <button type="button" className="cancel-btn" onClick={resetForm}>Clear</button>
          </div>
        </form>

        <input className="search-box" placeholder="Search country, WHO region..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Country</th>
                <th>Confirmed</th>
                <th>Deaths</th>
                <th>Recovered</th>
                <th>Active</th>
                <th>WHO Region</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.countryRegion}>
                  <td>{row.countryRegion}</td>
                  <td>{row.confirmed}</td>
                  <td>{row.deaths}</td>
                  <td>{row.recovered}</td>
                  <td>{row.active}</td>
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

export default AdminLatest;