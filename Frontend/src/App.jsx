import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import AdminRoute from "./components/AdminRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Countries from "./pages/Countries";
import Worldometer from "./pages/Worldometer";
import DayWise from "./pages/DayWise";
import FullGrouped from "./pages/FullGrouped";
import CovidClean from "./pages/CovidClean";
import UsaCounty from "./pages/UsaCounty";
import Latest from "./pages/Latest";
import Profile from "./pages/Profile";

import AdminPanel from "./pages/AdminPanel";
import AdminCountries from "./pages/AdminCountries";
import AdminDayWise from "./pages/AdminDayWise";
import AdminWorldometer from "./pages/AdminWorldometer";
import AdminLatest from "./pages/AdminLatest";
import AdminCovidClean from "./pages/AdminCovidClean";
import AdminUsaCounty from "./pages/AdminUsaCounty";
import AdminFullGrouped from "./pages/AdminFullGrouped";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    const updateAuth = () => {
      setToken(localStorage.getItem("token"));
    };

    window.addEventListener("authChange", updateAuth);

    return () => {
      window.removeEventListener("authChange", updateAuth);
    };
  }, []);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={token ? <Navigate to="/dashboard" replace /> : <Login />}
        />

        <Route path="/register" element={<Register />} />

        {/* PROTECTED ROUTES */}
        <Route
          path="/dashboard"
          element={token ? <Dashboard /> : <Navigate to="/" replace />}
        />
        <Route
          path="/countries"
          element={token ? <Countries /> : <Navigate to="/" replace />}
        />
        <Route
          path="/worldometer"
          element={token ? <Worldometer /> : <Navigate to="/" replace />}
        />
        <Route
          path="/daywise"
          element={token ? <DayWise /> : <Navigate to="/" replace />}
        />
        <Route
          path="/fullgrouped"
          element={token ? <FullGrouped /> : <Navigate to="/" replace />}
        />
        <Route
          path="/covidclean"
          element={token ? <CovidClean /> : <Navigate to="/" replace />}
        />
        <Route
          path="/usacounty"
          element={token ? <UsaCounty /> : <Navigate to="/" replace />}
        />
        <Route
          path="/latest"
          element={token ? <Latest /> : <Navigate to="/" replace />}
        />
        <Route
          path="/profile"
          element={token ? <Profile /> : <Navigate to="/" replace />}
        />

        {/* ADMIN ROUTES */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminPanel />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/countries"
          element={
            <AdminRoute>
              <AdminCountries />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/daywise"
          element={
            <AdminRoute>
              <AdminDayWise />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/worldometer"
          element={
            <AdminRoute>
              <AdminWorldometer />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/latest"
          element={
            <AdminRoute>
              <AdminLatest />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/covidclean"
          element={
            <AdminRoute>
              <AdminCovidClean />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/usacounty"
          element={
            <AdminRoute>
              <AdminUsaCounty />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/fullgrouped"
          element={
            <AdminRoute>
              <AdminFullGrouped />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;