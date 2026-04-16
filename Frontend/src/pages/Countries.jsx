import React, { useEffect, useState } from "react";
import API from "../api/axios";
import "./Countries.css";

function Countries() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    try {
      const res = await API.get("/countries");
      setCountries(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error fetching countries:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 Calculate risk
  const getRiskClass = (item) => {
    const confirmed = item.confirmed || item.cases || 0;
    const deaths = item.deaths || 0;

    if (confirmed > 0 && deaths / confirmed >= 0.7) {
      return "high-risk-row";
    }

    return "";
  };

  return (
    <div className="countries-page">
      <div className="countries-card">
        <h2>Countries Data</h2>

        {loading ? (
          <p>Loading...</p>
        ) : countries.length === 0 ? (
          <p>No data found</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Country</th>
                  <th>Confirmed</th>
                  <th>Deaths</th>
                  <th>Recovered</th>
                  <th>Active</th>
                </tr>
              </thead>

              <tbody>
                {countries.map((item, index) => (
                  <tr key={index} className={getRiskClass(item)}>
                    <td>{item.country || "N/A"}</td>
                    <td>{item.confirmed || item.cases || "N/A"}</td>
                    <td>{item.deaths || "N/A"}</td>
                    <td>{item.recovered || "N/A"}</td>
                    <td>{item.active || "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Countries;