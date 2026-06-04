import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2>Job Portal</h2>

      <ul>

        <li>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "active-link" : ""
            }
          >
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/clients"
            className={({ isActive }) =>
              isActive ? "active-link" : ""
            }
          >
            Clients
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/partners"
            className={({ isActive }) =>
              isActive ? "active-link" : ""
            }
          >
            Partners
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/jobs"
            className={({ isActive }) =>
              isActive ? "active-link" : ""
            }
          >
            Jobs
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/candidates"
            className={({ isActive }) =>
              isActive ? "active-link" : ""
            }
          >
            Candidates
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/applications"
            className={({ isActive }) =>
              isActive ? "active-link" : ""
            }
          >
            Applications
          </NavLink>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;