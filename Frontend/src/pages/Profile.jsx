import React from "react";
import { Navigate } from "react-router-dom";
import "./Profile.css";

function Profile() {
  const token = localStorage.getItem("token");
  const name = localStorage.getItem("name");
  const email = localStorage.getItem("email");
  const role = localStorage.getItem("role");

  if (!token) return <Navigate to="/" />;

  return (
    <div className="profile-page">
      <div className="profile-card">

        {/* Avatar */}
        <div className="profile-avatar">
          {name ? name.charAt(0).toUpperCase() : "U"}
        </div>

        <h2>{name || "User"}</h2>

        <div className="profile-row">
          <span>Email</span>
          <strong>{email || "Not available"}</strong>
        </div>

        <div className="profile-row">
          <span>Role</span>
          <strong>{role || "Not available"}</strong>
        </div>

      </div>
    </div>
  );
}

export default Profile;