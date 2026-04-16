import React, { useEffect, useState } from "react";
import API from "../api/axios";
import "./Dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({
    countries: 0,
    worldometer: 0,
    daywise: 0,
    fullgrouped: 0,
    covidclean: 0,
    usacounty: 0,
    latest: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const [
        countriesRes,
        worldometerRes,
        daywiseRes,
        fullgroupedRes,
        covidcleanRes,
        usacountyRes,
        latestRes,
      ] = await Promise.all([
        API.get("/countries"),
        API.get("/worldometer-data"),
        API.get("/day-wise"),
        API.get("/full-grouped"),
        API.get("/covid-clean-complete"),
        API.get("/usa-county-wise"),
        API.get("/country-wise-latest"),
      ]);

      setStats({
        countries: Array.isArray(countriesRes.data) ? countriesRes.data.length : 0,
        worldometer: Array.isArray(worldometerRes.data) ? worldometerRes.data.length : 0,
        daywise: Array.isArray(daywiseRes.data) ? daywiseRes.data.length : 0,
        fullgrouped: Array.isArray(fullgroupedRes.data) ? fullgroupedRes.data.length : 0,
        covidclean: Array.isArray(covidcleanRes.data) ? covidcleanRes.data.length : 0,
        usacounty: Array.isArray(usacountyRes.data) ? usacountyRes.data.length : 0,
        latest: Array.isArray(latestRes.data) ? latestRes.data.length : 0,
      });
    } catch (error) {
      console.error("Dashboard fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    {
      title: "Countries",
      value: stats.countries,
      icon: "🌍",
      subtext: "Country level records",
      cardClass: "blue-card",
    },
    {
      title: "Worldometer",
      value: stats.worldometer,
      icon: "📊",
      subtext: "Live worldometer dataset",
      cardClass: "green-card",
    },
    {
      title: "Day Wise",
      value: stats.daywise,
      icon: "📅",
      subtext: "Daily trend entries",
      cardClass: "orange-card",
    },
    {
      title: "Full Grouped",
      value: stats.fullgrouped,
      icon: "🧾",
      subtext: "Grouped full reports",
      cardClass: "pink-card",
    },
    {
      title: "Covid Clean",
      value: stats.covidclean,
      icon: "🧪",
      subtext: "Clean complete dataset",
      cardClass: "purple-card",
    },
    {
      title: "USA County",
      value: stats.usacounty,
      icon: "🇺🇸",
      subtext: "County wise records",
      cardClass: "cyan-card",
    },
    {
      title: "Latest",
      value: stats.latest,
      icon: "⚡",
      subtext: "Latest country summary",
      cardClass: "red-card",
    },
  ];

  const totalRecords =
    stats.countries +
    stats.worldometer +
    stats.daywise +
    stats.fullgrouped +
    stats.covidclean +
    stats.usacounty +
    stats.latest;

  return (
    <div className="dashboard-page">
      <div className="dashboard-bg-shape shape-1"></div>
      <div className="dashboard-bg-shape shape-2"></div>
      <div className="dashboard-bg-shape shape-3"></div>

      <div className="dashboard-hero">
        <div className="dashboard-hero-left">
          <span className="dashboard-badge">COVID-19 Analytics Hub</span>
          <h1>Smart COVID Dashboard</h1>
          <p>
            Explore all COVID-related datasets in one clean, modern, and
            interactive dashboard.
          </p>

          <div className="hero-mini-stats">
            <div className="hero-mini-card">
              <span>Total Sources</span>
              <strong>7</strong>
            </div>
            <div className="hero-mini-card">
              <span>Total Records</span>
              <strong>{totalRecords}</strong>
            </div>
          </div>
        </div>

        <div className="dashboard-hero-right">
          <div className="hero-glass-card">
            <div className="hero-circle">🦠</div>
            <h3>Health Data Monitor</h3>
            <p>Track datasets, records, and trends with a polished UI.</p>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="dashboard-loading">
          <div className="loader-ring"></div>
          <p>Loading dashboard data...</p>
        </div>
      ) : (
        <div className="dashboard-grid">
          {cards.map((card, index) => (
            <div key={index} className={`dashboard-card ${card.cardClass}`}>
              <div className="card-top-row">
                <div className="card-icon">{card.icon}</div>
                <div className="card-dot"></div>
              </div>

              <h3>{card.title}</h3>
              <h2>{card.value}</h2>
              <p>{card.subtext}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;