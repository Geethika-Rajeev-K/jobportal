
window.global = window;
import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import "./MainLayout.css";
import ChatLayout from "../components/chat/ChatLayout";



function MainLayout() {

  const [collapsed, setCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const location = useLocation();

  const fullName =
    localStorage.getItem("fullName") || "Admin User";

  const role =
    localStorage.getItem("role") || "ADMIN";
    const isClient =
  localStorage.getItem("isClient");

const activePanel =
  localStorage.getItem("activePanel") || role;

  /* ALL MENU ITEMS */
  const allMenuItems = [
    { path: "/dashboard", label: "Dashboard", icon: "📊" },
    { path: "/clients", label: "Clients", icon: "🏢" },
    { path: "/partners", label: "Partners", icon: "🤝" },
    { path: "/jobs", label: "Jobs", icon: "💼" },
    { path: "/candidates", label: "Candidates", icon: "👥" },
    { path: "/applications", label: "Applications", icon: "📝" },
  ];

  /* ROLE BASED MENUS */
  let menuItems = allMenuItems;

  if (
  activePanel === "CLIENT" ||
  activePanel === "PARTNER"
) {

    menuItems = [
      { path: "/dashboard", label: "Dashboard", icon: "📊" },
      { path: "/jobs", label: "Jobs", icon: "💼" },
      { path: "/candidates", label: "Candidates", icon: "👥" },
      { path: "/applications", label: "Applications", icon: "📝" },
    ];
  }

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    localStorage.removeItem("email");
    localStorage.removeItem("fullName");

    navigate("/login");
  };

  return (

    <div className="app-layout">

      {/* Sidebar */}
      <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>

        <div className="sidebar-header">

          <div className="logo">
  <span className="logo-icon">🎯</span>

  {!collapsed && (
    <span className="logo-text">
      {getPanelTitle(activePanel)}
    </span>
  )}
</div>

          <button
            className="collapse-btn"
            onClick={() =>
              setCollapsed(!collapsed)
            }
          >
            {collapsed ? "→" : "←"}
          </button>

        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">

          {menuItems.map((item) => (

            <button
              key={item.path}
              className={`nav-item ${
                location.pathname === item.path
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                navigate(item.path)
              }
            >
              <span className="nav-icon">
                {item.icon}
              </span>

              {!collapsed && (
                <span className="nav-label">
                  {item.label}
                </span>
              )}

            </button>

          ))}

        </nav>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">

          <div className="user-info-sidebar">

            <div className="user-avatar-sidebar">
              {getRoleLetter(role)}
            </div>

            {!collapsed && (

              <div className="user-details">

                <span className="user-name">
                  {fullName}
                </span>

                <span className="user-role">
                  {getRoleDisplay(activePanel)}
                </span>

              </div>

            )}

          </div>

        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="top-header">

          <div className="header-left">

            <h2>
              {getPageTitle(location.pathname)}
            </h2>

          </div>

          <div className="header-right">

            {/* Date */}
            <div className="date-chip">

              {new Date().toLocaleDateString(
                "en-US",
                {
                  month: "short",
                  day: "numeric",
                  year: "numeric"
                }
              )}

            </div>

<div
  className="user-info-header"
  style={{
    position: "relative",
    cursor: "pointer"
  }}
  onClick={() =>
    setProfileOpen(!profileOpen)
  }
>

  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      marginRight: "12px"
    }}
  >

    <span
      className="user-name-header"
      style={{
        fontWeight: "600",
        fontSize: "14px"
      }}
    >
      {getRoleDisplay(role)}
    </span>

    <span
      style={{
        fontSize: "12px",
        color: "#6b7280"
      }}
    >
      {fullName}
    </span>

  </div>

  <div className="user-avatar-header">
    {getRoleLetter(role)}
  </div>

  {profileOpen && (

    <div
      style={{
        position: "absolute",
        top: "65px",
        right: "0",
        width: "220px",
        background: "#fff",
        borderRadius: "16px",
        boxShadow:
          "0 10px 30px rgba(0,0,0,0.1)",
        border:
          "1px solid #e5e7eb",
        overflow: "hidden",
        zIndex: 999
      }}
    >

      <div
        style={{
          padding: "16px"
        }}
      >
        <div
          style={{
            fontWeight: "700"
          }}
        >
          {fullName}
        </div>

        <div
          style={{
            color: "#6b7280",
            fontSize: "13px"
          }}
        >
          {getRoleDisplay(role)}
        </div>
      </div>
      {role === "PARTNER" &&
 isClient === "true" && (

  <button
    onClick={() => {

      if (
        activePanel === "PARTNER"
      ) {

        localStorage.setItem(
          "activePanel",
          "CLIENT"
        );

      } else {

        localStorage.setItem(
          "activePanel",
          "PARTNER"
        );

      }

      window.location.reload();
    }}
    style={{
      width: "100%",
      border: "none",
      background: "white",
      padding: "14px",
      textAlign: "left",
      cursor: "pointer",
      fontWeight: "600"
    }}
  >
    {activePanel === "PARTNER"
      ? "🔄 Switch To Client"
      : "🔄 Switch To Partner"}
  </button>

)}

      <button
        onClick={handleLogout}
        style={{
          width: "100%",
          border: "none",
          background: "white",
          padding: "14px",
          textAlign: "left",
          cursor: "pointer",
          color: "#dc2626",
          fontWeight: "600"
        }}
      >
        🚪 Logout
      </button>

    </div>

  )}

</div>
          </div>

        </header>

        <div className="content-area">
  <Outlet />
</div>

{(
  role === "ADMIN" ||
  role === "PARTNER"
) && (
  <ChatLayout />
)}

      </main>

    </div>
  );
}

/* ROLE LETTER */
function getRoleLetter(role) {

  if (!role) return "U";

  switch (role.toUpperCase()) {

    case "SUPER_ADMIN":
      return "S";

    case "ADMIN":
      return "A";

    case "CLIENT":
      return "C";

    case "PARTNER":
      return "P";

    case "CANDIDATE":
      return "C";

    default:
      return role.charAt(0).toUpperCase();
  }
}

/* ROLE DISPLAY */
function getRoleDisplay(role) {

  if (!role) return "User";

  switch (role.toUpperCase()) {

    case "SUPER_ADMIN":
      return "Super Admin";

    case "ADMIN":
      return "Admin";

    case "CLIENT":
      return "Client";

    case "PARTNER":
      return "Partner";

    case "CANDIDATE":
      return "Candidate";

    default:
      return role;
  }
}


/* PANEL TITLE */
function getPanelTitle(role) {

  if (!role) return "User Panel";

  switch (role.toUpperCase()) {

    case "SUPER_ADMIN":
      return "Super Admin Panel";

    case "ADMIN":
      return "Admin Panel";

    case "CLIENT":
      return "Client Panel";

    case "PARTNER":
      return "Partner Panel";

    case "CANDIDATE":
      return "Candidate Panel";

    default:
      return "User Panel";
  }
}

/* PAGE TITLES */
function getPageTitle(path) {

  const titles = {
    "/dashboard": "Dashboard",
    "/clients": "Clients",
    "/partners": "Partners",
    "/jobs": "Jobs",
    "/candidates": "Candidates",
    "/applications": "Applications"
  };

  return titles[path] || "JobPortal";
}

export default MainLayout;