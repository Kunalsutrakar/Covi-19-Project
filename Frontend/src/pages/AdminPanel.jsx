import React from "react";
import { Link } from "react-router-dom";
import "./AdminPanel.css";

function AdminPanel() {
  const sections = [
    { name: "Countries", path: "/admin/countries" },
    { name: "Day Wise", path: "/admin/daywise" },
    { name: "Worldometer", path: "/admin/worldometer" },
    { name: "Latest", path: "/admin/latest" },
    { name: "Covid Clean", path: "/admin/covidclean" },
    { name: "USA County", path: "/admin/usacounty" },
    { name: "Full Grouped", path: "/admin/fullgrouped" },
  ];

  return (
    <div className="admin-page">
      <div className="admin-card">
        <h2>Admin Panel</h2>
        <p>Manage all COVID dashboard data from here.</p>

        <div className="admin-grid">
          {sections.map((section) => (
            <Link key={section.path} to={section.path} className="admin-box">
              {section.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;