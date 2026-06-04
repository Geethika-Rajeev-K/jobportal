import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPartner } from "../../services/partnerService";
import { toast } from "react-toastify";

function AddPartner() {

  const navigate = useNavigate();

  const [partner, setPartner] = useState({
    name: "",
    contactEmail: "",
    contactPhone: "",
    status: "active"
  });

  const [showModal, setShowModal] = useState(false);
  const [savedPartner, setSavedPartner] = useState(null);

  const handleChange = (e) => {

    setPartner({
      ...partner,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response =
        await createPartner(partner);

      setSavedPartner(response.data);

      setShowModal(true);

    } catch (error) {

      console.error(error);

      toast.error(
        "❌ Failed to create partner"
      );

    }

  };

  const inputStyle = {
    width: "100%",
    padding: "14px",
    border: "1px solid #dbe2ea",
    borderRadius: "12px",
    fontSize: "15px",
    boxSizing: "border-box"
  };

  const labelStyle = {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
    color: "#1e293b"
  };

  return (
    <>
      <div
        style={{
          padding: "30px"
        }}
      >
        <div
          style={{
            maxWidth: "700px",
            background: "#fff",
            borderRadius: "20px",
            padding: "35px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
          }}
        >

          <h1
            style={{
              fontSize: "32px",
              fontWeight: "700",
              marginBottom: "8px"
            }}
          >
            Add Partner
          </h1>

          <p
            style={{
              color: "#64748b",
              marginBottom: "30px"
            }}
          >
            Create a new partner account
          </p>

          <form onSubmit={handleSubmit}>

            <div style={{ marginBottom: "20px" }}>
              <label style={labelStyle}>
                Partner Name
              </label>

              <input
                type="text"
                name="name"
                value={partner.name}
                onChange={handleChange}
                placeholder="Enter partner name"
                required
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={labelStyle}>
                Email Address
              </label>

              <input
                type="email"
                name="contactEmail"
                value={partner.contactEmail}
                onChange={handleChange}
                placeholder="Enter email address"
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={labelStyle}>
                Phone Number
              </label>

              <input
                type="text"
                name="contactPhone"
                value={partner.contactPhone}
                onChange={handleChange}
                placeholder="Enter phone number"
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: "30px" }}>
              <label style={labelStyle}>
                Status
              </label>

              <select
                name="status"
                value={partner.status}
                onChange={handleChange}
                style={inputStyle}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="blocked">Blocked</option>
              </select>
            </div>

            <div
              style={{
                display: "flex",
                gap: "12px"
              }}
            >
              <button
                type="submit"
                style={{
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  padding: "12px 24px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "600"
                }}
              >
                Save Partner
              </button>

              <button
                type="button"
                onClick={() => navigate("/partners")}
                style={{
                  background: "#e2e8f0",
                  border: "none",
                  padding: "12px 24px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "600"
                }}
              >
                Cancel
              </button>
            </div>

          </form>

        </div>
      </div>

      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.45)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999
          }}
        >
          <div
            style={{
              width: "450px",
              background: "#fff",
              borderRadius: "20px",
              padding: "30px",
              textAlign: "center",
              boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
            }}
          >
            <div
              style={{
                fontSize: "50px",
                marginBottom: "10px"
              }}
            >
              ✅
            </div>

            <h2>
              Partner Added Successfully
            </h2>

            <p>
              <strong>
                {savedPartner?.name}
              </strong>{" "}
              has been added successfully.
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "12px",
                marginTop: "20px"
              }}
            >
              <button
                onClick={() =>
                  navigate(
                    `/partners/edit/${savedPartner?.id}`
                  )
                }
                style={{
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  padding: "10px 16px",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                Edit Partner
              </button>

              <button
                onClick={() => {

                  setShowModal(false);
                  navigate("/partners");

                }}
                style={{
                  background: "#16a34a",
                  color: "#fff",
                  border: "none",
                  padding: "10px 16px",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                View Partners
              </button>

            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default AddPartner;