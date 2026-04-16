import React, { useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import "./UsaCounty.css";

function UsaCounty() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    fetchUsaCountyData();
  }, []);

  const fetchUsaCountyData = async () => {
    try {
      const res = await API.get("/usa-county-wise");
      const data = Array.isArray(res.data) ? res.data : [];
      setRows(data);
    } catch (error) {
      console.error("Error fetching USA county data:", error);
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredRows = useMemo(() => {
    const search = searchTerm.toLowerCase();

    const filtered = rows.filter((row) => {
      return (
        String(row.uid ?? "").toLowerCase().includes(search) ||
        String(row.admin2 ?? "").toLowerCase().includes(search) ||
        String(row.provinceState ?? "").toLowerCase().includes(search) ||
        String(row.fips ?? "").toLowerCase().includes(search) ||
        String(row.confirmed ?? "").toLowerCase().includes(search) ||
        String(row.deaths ?? "").toLowerCase().includes(search) ||
        String(row.countryRegion ?? "").toLowerCase().includes(search)
      );
    });

    return filtered.sort((a, b) =>
      String(a.admin2 ?? "").localeCompare(String(b.admin2 ?? ""))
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

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const getRiskClass = (row) => {
    const confirmed = row.confirmed || 0;
    const deaths = row.deaths || 0;

    if (confirmed > 0 && deaths / confirmed >= 0.7) {
      return "high-risk-row";
    }

    return "";
  };

  return (
    <div className="usacounty-page">
      <div className="usacounty-card">
        <div className="usacounty-top">
          <h2>USA County Wise Data</h2>

          <input
            type="text"
            placeholder="Search by county, state, country, fips..."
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
                    <th>UID</th>
                    <th>County</th>
                    <th>State</th>
                    <th>Country</th>
                    <th>FIPS</th>
                    <th>Confirmed</th>
                    <th>Deaths</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedRows.map((row) => (
                    <tr key={row.uid} className={getRiskClass(row)}>
                      <td>{row.uid ?? "N/A"}</td>
                      <td>{row.admin2 ?? "N/A"}</td>
                      <td>{row.provinceState ?? "N/A"}</td>
                      <td>{row.countryRegion ?? "N/A"}</td>
                      <td>{row.fips ?? "N/A"}</td>
                      <td>{row.confirmed ?? "N/A"}</td>
                      <td>{row.deaths ?? "N/A"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pagination">
              <button onClick={handlePrevious} disabled={currentPage === 1}>
                Previous
              </button>

              <span>
                Page {currentPage} of {totalPages || 1}
              </span>

              <button
                onClick={handleNext}
                disabled={currentPage === totalPages || totalPages === 0}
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

export default UsaCounty;