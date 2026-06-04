import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const [open, setOpen] =
    useState(false);

  const role =
    localStorage.getItem("role");

  const email =
    localStorage.getItem("email");

  const fullName =
    localStorage.getItem("fullName");

  const handleLogout = () => {

    localStorage.clear();

    navigate("/login");
  };

  return (

    <div className="navbar">

      <div>
        <h3>
          Welcome {role}
        </h3>
      </div>

      <div className="profile-menu">

        <button
          className="profile-btn"
          onClick={() =>
            setOpen(!open)
          }
        >
          👤 {role}
        </button>

        {open && (

          <div className="dropdown">

            <p>
              <strong>
                {role}
              </strong>
            </p>

            <p>
              {fullName}
            </p>

            <p>
              {email}
            </p>

            <hr />

            <button
              onClick={handleLogout}
            >
              Logout
            </button>

          </div>

        )}

      </div>

    </div>
  );
}

export default Navbar;