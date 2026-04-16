import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const isAuthPage =
    location.pathname === "/" || location.pathname === "/register";

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const userName = localStorage.getItem("name") || "User";
  const userEmail = localStorage.getItem("email") || "No email";
  const role = localStorage.getItem("role") || "";

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-theme");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-theme");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    const updateAuthState = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };

    window.addEventListener("authChange", updateAuthState);

    return () => {
      window.removeEventListener("authChange", updateAuthState);
    };
  }, []);

const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("name");
  localStorage.removeItem("email");
  localStorage.removeItem("role");

  setShowProfileMenu(false);
  setIsLoggedIn(false);

  window.dispatchEvent(new Event("authChange"));
  navigate("/", { replace: true });
};

  const handleProfileClick = () => {
    setShowProfileMenu(false);
    navigate("/profile");
  };

  const handleLoginClick = () => {
    navigate("/", { replace: true });
  };

  const navItems = [
    { path: "/dashboard", label: "Dashboard" },
    { path: "/countries", label: "Countries" },
    { path: "/worldometer", label: "Worldometer" },
    { path: "/daywise", label: "Day Wise" },
    { path: "/fullgrouped", label: "Full Grouped" },
    { path: "/covidclean", label: "Covid Clean" },
    { path: "/usacounty", label: "USA County" },
    { path: "/latest", label: "Latest" },
    ...(role === "ADMIN" ? [{ path: "/admin", label: "Admin Panel" }] : []),
  ];

  if (isAuthPage) return null;

  return (
    <nav className="navbar">
      <div className="navbar-logo">COVID Dashboard</div>

      <div className="navbar-links">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={location.pathname === item.path ? "active-link" : ""}
          >
            {item.label}
          </Link>
        ))}

        <button
          className="theme-toggle-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Light" : "Dark"}
        </button>

        {isLoggedIn ? (
          <div className="profile-wrapper" ref={dropdownRef}>
            <div
              className="profile-trigger"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <div className="profile-avatar">
                {userName.charAt(0).toUpperCase()}
              </div>
              <span className="profile-name">{userName}</span>
            </div>

            {showProfileMenu && (
              <div className="profile-dropdown">
                <div className="profile-dropdown-header">
                  <div className="profile-avatar large">
                    {userName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4>{userName}</h4>
                    <p>{userEmail}</p>
                    <p>{role}</p>
                  </div>
                </div>

                <button className="dropdown-item" onClick={handleProfileClick}>
                  My Profile
                </button>

                

                <button
                  className="dropdown-item logout-item"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <button className="login-btn" onClick={handleLoginClick}>
            Login
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;