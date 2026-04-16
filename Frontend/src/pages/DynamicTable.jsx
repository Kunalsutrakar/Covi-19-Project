import React from "react";
import "./DynamicTable.css";

function formatValue(value) {
  if (value === null || value === undefined) return "N/A";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function DynamicTable({ title, data, loading }) {
  const rows = Array.isArray(data) ? data : data ? [data] : [];

  if (loading) {
    return (
      <div className="dynamic-page">
        <div className="dynamic-card">
          <h2>{title}</h2>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!rows.length) {
    return (
      <div className="dynamic-page">
        <div className="dynamic-card">
          <h2>{title}</h2>
          <p>No data found</p>
        </div>
      </div>
    );
  }

  const columns = Array.from(
    rows.reduce((set, row) => {
      Object.keys(row || {}).forEach((key) => set.add(key));
      return set;
    }, new Set())
  );

  return (
    <div className="dynamic-page">
      <div className="dynamic-card">
        <h2>{title}</h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={row.id || rowIndex}>
                  {columns.map((col) => (
                    <td key={col}>{formatValue(row[col])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DynamicTable;