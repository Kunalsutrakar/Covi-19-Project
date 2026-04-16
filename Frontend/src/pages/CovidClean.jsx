import React, { useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import "./CovidClean.css";

function CovidClean() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    fetchCovidCleanData();
  }, []);

  const fetchCovidCleanData = async () => {
    try {
      const res = await API.get("/covid-clean-complete");
      console.log("COVID CLEAN RESPONSE:", res.data);

      const data = Array.isArray(res.data) ? res.data : [];
      setRows(data);
    } catch (error) {
      console.error("Error fetching covid clean data:", error);
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredRows = useMemo(() => {
    const search = searchTerm.toLowerCase();

    const filtered = rows.filter((row) => {
      return (
        String(row.countryRegion ?? "").toLowerCase().includes(search) ||
        String(row.provinceState ?? "").toLowerCase().includes(search) ||
        String(row.date ?? "").toLowerCase().includes(search) ||
        String(row.whoRegion ?? "").toLowerCase().includes(search)
      );
    });

    return filtered.sort((a, b) =>
      String(a.countryRegion ?? "").localeCompare(String(b.countryRegion ?? ""))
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
    <div className="covidclean-page">
      <div className="covidclean-card">
        <div className="covidclean-top">
          <h2>Covid Clean Complete Data</h2>

          <input
            type="text"
            placeholder="Search by country, province, date, WHO region..."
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
                    <th>Province</th>
                    <th>Date</th>
                    <th>Confirmed</th>
                    <th>Deaths</th>
                    <th>Recovered</th>
                    <th>Active</th>
                    <th>WHO Region</th>
                    <th>Latitude</th>
                    <th>Longitude</th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedRows.map((row, index) => (
                    <tr key={row.id || index} className={getRiskClass(row)}>
                      <td>{row.countryRegion ?? "N/A"}</td>
                      <td>{row.provinceState ?? "N/A"}</td>
                      <td>{row.date ?? "N/A"}</td>
                      <td>{row.confirmed ?? "N/A"}</td>
                      <td>{row.deaths ?? "N/A"}</td>
                      <td>{row.recovered ?? "N/A"}</td>
                      <td>{row.active ?? "N/A"}</td>
                      <td>{row.whoRegion ?? "N/A"}</td>
                      <td>{row.lat ?? "N/A"}</td>
                      <td>{row.lon ?? "N/A"}</td>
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

export default CovidClean;