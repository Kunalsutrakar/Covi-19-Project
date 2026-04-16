import React, { useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import "./AdminCrud.css";

const initialForm = {
  uid: "",
  iso2: "",
  iso3: "",
  code3: "",
  fips: "",
  admin2: "",
  provinceState: "",
  countryRegion: "",
  lat: "",
  lon: "",
  combinedKey: "",
  confirmed: "",
  deaths: "",
};

function AdminUsaCounty() {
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
      const res = await API.get("/usa-county-wise");
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error(error);
      alert("Failed to load usa county data");
    }
  };

  const filteredRows = useMemo(() => {
    const search = searchTerm.toLowerCase();
    return rows.filter(
      (row) =>
        String(row.admin2 ?? "").toLowerCase().includes(search) ||
        String(row.provinceState ?? "").toLowerCase().includes(search) ||
        String(row.countryRegion ?? "").toLowerCase().includes(search) ||
        String(row.fips ?? "").toLowerCase().includes(search)
    );
  }, [rows, searchTerm]);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleEdit = (row) => {
    setForm({
      uid: row.uid ?? "",
      iso2: row.iso2 ?? "",
      iso3: row.iso3 ?? "",
      code3: row.code3 ?? "",
      fips: row.fips ?? "",
      admin2: row.admin2 ?? "",
      provinceState: row.provinceState ?? "",
      countryRegion: row.countryRegion ?? "",
      lat: row.lat ?? "",
      lon: row.lon ?? "",
      combinedKey: row.combinedKey ?? "",
      confirmed: row.confirmed ?? "",
      deaths: row.deaths ?? "",
    });
    setEditingId(row.uid);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete UID ${id}?`)) return;
    try {
      await API.delete(`/usa-county-wise/${id}`);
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
      uid: numOrNull(form.uid),
      iso2: form.iso2,
      iso3: form.iso3,
      code3: numOrNull(form.code3),
      fips: numOrNull(form.fips),
      admin2: form.admin2,
      provinceState: form.provinceState,
      countryRegion: form.countryRegion,
      lat: numOrNull(form.lat),
      lon: numOrNull(form.lon),
      combinedKey: form.combinedKey,
      confirmed: numOrNull(form.confirmed),
      deaths: numOrNull(form.deaths),
    };

    try {
      if (editingId) {
        await API.put(`/usa-county-wise/${editingId}`, payload);
        alert("Updated successfully");
      } else {
        await API.post("/usa-county-wise", payload);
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
        <h2>Admin USA County</h2>

        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <input name="uid" type="number" placeholder="UID" value={form.uid} onChange={handleChange} disabled={!!editingId} required />
            <input name="iso2" placeholder="ISO2" value={form.iso2} onChange={handleChange} />
            <input name="iso3" placeholder="ISO3" value={form.iso3} onChange={handleChange} />
            <input name="code3" type="number" placeholder="Code3" value={form.code3} onChange={handleChange} />
            <input name="fips" type="number" placeholder="FIPS" value={form.fips} onChange={handleChange} />
            <input name="admin2" placeholder="County/Admin2" value={form.admin2} onChange={handleChange} />
            <input name="provinceState" placeholder="State/Province" value={form.provinceState} onChange={handleChange} />
            <input name="countryRegion" placeholder="Country Region" value={form.countryRegion} onChange={handleChange} />
            <input name="lat" type="number" step="any" placeholder="Latitude" value={form.lat} onChange={handleChange} />
            <input name="lon" type="number" step="any" placeholder="Longitude" value={form.lon} onChange={handleChange} />
            <input name="combinedKey" placeholder="Combined Key" value={form.combinedKey} onChange={handleChange} />
            <input name="confirmed" type="number" placeholder="Confirmed" value={form.confirmed} onChange={handleChange} />
            <input name="deaths" type="number" placeholder="Deaths" value={form.deaths} onChange={handleChange} />
          </div>

          <div className="form-actions">
            <button type="submit">{editingId ? "Update" : "Add"}</button>
            <button type="button" className="cancel-btn" onClick={resetForm}>Clear</button>
          </div>
        </form>

        <input className="search-box" placeholder="Search county, state, FIPS..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>UID</th>
                <th>County</th>
                <th>State</th>
                <th>FIPS</th>
                <th>Confirmed</th>
                <th>Deaths</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.uid}>
                  <td>{row.uid}</td>
                  <td>{row.admin2}</td>
                  <td>{row.provinceState}</td>
                  <td>{row.fips}</td>
                  <td>{row.confirmed}</td>
                  <td>{row.deaths}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="edit-btn" onClick={() => handleEdit(row)}>Edit</button>
                      <button className="delete-btn" onClick={() => handleDelete(row.uid)}>Delete</button>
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

export default AdminUsaCounty;