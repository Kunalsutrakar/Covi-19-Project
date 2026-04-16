import React, { useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import "./DayWise.css";

function DayWise() {
  const [rows, setRows] = useState([]);
  const [columns, setColumns] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    fetchDayWiseData();
  }, []);

  const fetchDayWiseData = async () => {
    try {
      const res = await API.get("/day-wise");
      console.log("DAYWISE RESPONSE:", res.data);

      const data = Array.isArray(res.data) ? res.data : [];
      setRows(data);

      if (data.length > 0) {
        setColumns(Object.keys(data[0]));
      } else {
        setColumns([]);
      }
    } catch (error) {
      console.error("Error fetching day-wise data:", error);
      setRows([]);
      setColumns([]);
    } finally {
      setLoading(false);
    }
  };

  // 🔍 Filter + Sort
  const filteredRows = useMemo(() => {
    const filtered = rows.filter((row) =>
      columns.some((col) =>
        String(row[col] ?? "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      )
    );

    return filtered.sort((a, b) => {
      const firstCol = columns[0];
      return String(a[firstCol] ?? "").localeCompare(
        String(b[firstCol] ?? "")
      );
    });
  }, [rows, columns, searchTerm]);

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

  // 🔥 Detect columns dynamically
  const getRatioClass = (row) => {
    const confirmed =
      row.Confirmed || row.confirmed || row.totalCases || 0;

    const deaths =
      row.Deaths || row.deaths || row.totalDeaths || 0;

    if (confirmed > 0 && deaths / confirmed >= 0.7) {
      return "high-risk-row";
    }

    return "";
  };

  return (
    <div className="daywise-page">
      <div className="daywise-card">
        <div className="daywise-top">
          <h2>Day Wise Data</h2>

          <input
            type="text"
            placeholder="Search any value..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-box"
          />
        </div>

        {loading ? (
          <p className="message-text">Loading...</p>
        ) : rows.length === 0 ? (
          <p className="message-text">No data found</p>
        ) : (
          <>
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
                  {paginatedRows.map((row, index) => (
                    <tr key={index} className={getRatioClass(row)}>
                      {columns.map((col) => (
                        <td key={col}>
                          {row[col] !== null && row[col] !== undefined
                            ? String(row[col])
                            : "N/A"}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pagination">
              <button onClick={goToPreviousPage} disabled={currentPage === 1}>
                Previous
              </button>

              <span>
                Page {currentPage} of {totalPages || 1}
              </span>

              <button
                onClick={goToNextPage}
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

export default DayWise;