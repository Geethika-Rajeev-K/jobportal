import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddCandidate() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [partners, setPartners] = useState([]);
  const [partnerId, setPartnerId] = useState("");

  const role = localStorage.getItem("role");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNormalized: "",
    passportNumber: "",
    nationality: "",
    dob: ""
  });

  useEffect(() => {

  axios
    .get("http://localhost:8080/api/partners")
    .then((res) => {

      console.log("Partners:", res.data);

      setPartners(res.data);

    })
    .catch((err) => {

      console.error(
        "Failed to load partners",
        err
      );

    });

}, []);

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {

      const userId = localStorage.getItem("userId");

      let response;

      if (role === "ADMIN") {

        if (!partnerId) {

          setMessage("Please select a partner");

          setLoading(false);

          return;
        }

        response = await axios.post(
          `http://localhost:8080/candidates/admin/create?adminUserId=${userId}&partnerId=${partnerId}`,
          formData,
          {
            headers: {
              "Content-Type": "application/json"
            }
          }
        );

      } else {

        response = await axios.post(
          `http://localhost:8080/candidates/partner/create?partnerUserId=${userId}`,
          formData,
          {
            headers: {
              "Content-Type": "application/json"
            }
          }
        );

      }

      if (response.data) {

        setMessage("✓ Candidate added successfully!");

        setTimeout(() => {
          navigate("/candidates");
        }, 1500);
      }

    } catch (error) {

      console.error(error);

      setMessage(
        error.response?.data?.message ||
        "Failed to add candidate"
      );

    } finally {

      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #dbe2ea",
    borderRadius: "12px",
    fontSize: "14px",
    background: "#fff"
  };

  return (
    <div style={{ maxWidth: "850px", margin: "0 auto" }}>
      <div
        style={{
          background: "#fff",
          borderRadius: "24px",
          overflow: "hidden",
          boxShadow:
            "0 1px 3px rgba(0,0,0,0.05)"
        }}
      >

        {/* Header */}
        <div
          style={{
            padding: "24px 28px",
            borderBottom: "1px solid #eef2f6"
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "24px",
              fontWeight: "700"
            }}
          >
            Add Candidate
          </h1>

          <p
            style={{
              marginTop: "6px",
              color: "#64748b"
            }}
          >
            Create a new candidate profile
          </p>
        </div>

        {message && (
          <div
            style={{
              margin: "20px",
              padding: "12px",
              borderRadius: "10px",
              background:
                message.includes("✓")
                  ? "#dcfce7"
                  : "#fee2e2"
            }}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div
            style={{
              padding: "24px",
              display: "grid",
              gap: "16px"
            }}
          >

            {/* ADMIN ONLY */}
            {role === "ADMIN" && (
              <select
                value={partnerId}
                onChange={(e) =>
                  setPartnerId(e.target.value)
                }
                style={inputStyle}
                required
              >
                <option value="">
                  Select Partner
                </option>

                {partners.map((partner) => (
                  <option
                    key={partner.id}
                    value={partner.id}
                  >
                    {partner.name}
                  </option>
                ))}
              </select>
            )}

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              style={inputStyle}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              style={inputStyle}
              required
            />

            <input
              type="tel"
              name="phoneNormalized"
              placeholder="Phone Number"
              value={formData.phoneNormalized}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="text"
              name="passportNumber"
              placeholder="Passport Number"
              value={formData.passportNumber}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="text"
              name="nationality"
              placeholder="Nationality"
              value={formData.nationality}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              style={inputStyle}
            />

          </div>

          <div
            style={{
              padding: "24px",
              borderTop: "1px solid #eef2f6",
              display: "flex",
              gap: "12px"
            }}
          >
            <button
              type="submit"
              disabled={loading}
              style={{
                background: "#2563eb",
                color: "#fff",
                border: "none",
                padding: "12px 28px",
                borderRadius: "999px",
                cursor: "pointer"
              }}
            >
              {loading
                ? "Saving..."
                : "Save Candidate"}
            </button>

            <button
              type="button"
              onClick={() =>
                navigate("/candidates")
              }
              style={{
                background: "#e2e8f0",
                border: "none",
                padding: "12px 28px",
                borderRadius: "999px",
                cursor: "pointer"
              }}
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddCandidate;