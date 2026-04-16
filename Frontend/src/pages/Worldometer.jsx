import React, { useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import "./Worldometer.css";

function Worldometer() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    fetchWorldometerData();
  }, []);

  const fetchWorldometerData = async () => {
    try {
      const res = await API.get("/worldometer-data");
      console.log("WORLDOMETER RESPONSE:", res.data);

      const data = Array.isArray(res.data) ? res.data : [];
      setRows(data);
    } catch (error) {
      console.error("Error fetching worldometer data:", error);
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  // 🔍 Filter + Sort
  const filteredRows = useMemo(() => {
    const filtered = rows.filter((row) =>
      (row.countryRegion || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );

    return filtered.sort((a, b) =>
      (a.countryRegion || "").localeCompare(b.countryRegion || "")
    );
  }, [rows, searchTerm]);

  const totalPages = Math.ceil(filteredRows.length / itemsPerPage);

  const paginatedRows = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredRows.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredRows, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const goToPreviousPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  return (
    <div className="worldometer-page">
      <div className="worldometer-card">
        <div className="worldometer-top">
          <h2>Worldometer Data</h2>

          <input
            type="text"
            placeholder="Search by country name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-box"
          />
        </div>

        {loading ? (
          <p className="message-text">Loading...</p>
        ) : filteredRows.length === 0 ? (
          <p className="message-text">No data found</p>
        ) : (
          <>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Country</th>
                    <th>Continent</th>
                    <th>Population</th>
                    <th>Total Cases</th>
                    <th>New Cases</th>
                    <th>Total Deaths</th>
                    <th>Total Recovered</th>
                    <th>Active Cases</th>
                    <th>Critical</th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedRows.map((row, index) => {
                    const isHighRisk =
                      row.totalCases > 0 &&
                      row.totalDeaths / row.totalCases >= 0.7;

                    return (
                      <tr
                        key={`${row.countryRegion || "row"}-${index}`}
                        className={isHighRisk ? "high-risk-row" : ""}
                      >
                        <td>{row.countryRegion ?? "N/A"}</td>
                        <td>{row.continent ?? "N/A"}</td>
                        <td>{row.population ?? "N/A"}</td>
                        <td>{row.totalCases ?? "N/A"}</td>
                        <td>{row.newCases ?? "N/A"}</td>
                        <td>{row.totalDeaths ?? "N/A"}</td>
                        <td>{row.totalRecovered ?? "N/A"}</td>
                        <td>{row.activeCases ?? "N/A"}</td>
                        <td>{row.seriousCritical ?? "N/A"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="pagination">
              <button onClick={goToPreviousPage} disabled={currentPage === 1}>
                Previous
              </button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Worldometer;