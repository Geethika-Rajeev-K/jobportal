import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditCandidate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNormalized: "",
    passportNumber: "",
    nationality: "",
    dob: "",
    canonicalStatus: ""
  });

  // Function to get CSRF token from cookie
  const getCsrfTokenFromCookie = () => {
    const name = "XSRF-TOKEN";
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
      const [cookieName, cookieValue] = cookie.trim().split('=');
      if (cookieName === name) {
        return cookieValue;
      }
    }
    return null;
  };

  // Fetch CSRF token
  const fetchCsrfToken = async () => {
    try {
      await axios.get("http://localhost:8080/auth/csrf", {
        withCredentials: true
      });
      return getCsrfTokenFromCookie();
    } catch (error) {
      console.error("CSRF fetch error:", error);
      return null;
    }
  };

  useEffect(() => {
    loadCandidateDetails();
  }, [id]);

  const loadCandidateDetails = async () => {
    setLoading(true);
    try {
      // First fetch CSRF token
      await fetchCsrfToken();
      
      const response = await axios.get(`http://localhost:8080/candidates/${id}`, {
        withCredentials: true
      });
      const candidate = response.data;
      setFormData({
        fullName: candidate.fullName || "",
        email: candidate.email || "",
        phoneNormalized: candidate.phoneNormalized || "",
        passportNumber: candidate.passportNumber || "",
        nationality: candidate.nationality || "",
        dob: candidate.dob ? candidate.dob.split('T')[0] : "",
        canonicalStatus: candidate.canonicalStatus || "ACTIVE"
      });
    } catch (error) {
      console.error(error);
      setMessage("Failed to load candidate details");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      // Get fresh CSRF token before submitting
      const csrfToken = await fetchCsrfToken();
      
      await axios.put(`http://localhost:8080/candidates/${id}`, formData, {
        headers: {
          "Content-Type": "application/json",
          "X-XSRF-TOKEN": csrfToken || ""
        },
        withCredentials: true
      });
      
      setMessage("Candidate updated successfully!");
      setTimeout(() => {
        navigate(`/candidates/${id}`);
      }, 1500);
    } catch (error) {
      console.error(error);
      if (error.response?.status === 403) {
        setMessage("Session expired. Please refresh the page and try again.");
      } else if (error.response?.status === 401) {
        setMessage("Please login again.");
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setMessage("Failed to update candidate");
      }
      setTimeout(() => setMessage(""), 3000);
    } finally {
      setSaving(false);
    }
  };

  const DetailRow = ({ label, name, type = "text", required = false, options = null }) => (
    <div style={{
      display: 'flex',
      padding: '14px 0',
      borderBottom: '1px solid #f0f2f5',
      alignItems: 'flex-start'
    }}>
      <div style={{
        width: '160px',
        fontSize: '13px',
        fontWeight: '500',
        color: '#6b7280',
        flexShrink: 0,
        paddingTop: '10px'
      }}>
        {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
      </div>
      <div style={{ flex: 1 }}>
        {options ? (
          <select
            name={name}
            value={formData[name]}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '10px 14px',
              border: '1px solid #e5e7eb',
              borderRadius: '12px',
              fontSize: '14px',
              color: '#1a1f36',
              background: '#ffffff'
            }}
          >
            {options.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        ) : (
          <input
            type={type}
            name={name}
            value={formData[name]}
            onChange={handleChange}
            required={required}
            style={{
              width: '100%',
              padding: '10px 14px',
              border: '1px solid #e5e7eb',
              borderRadius: '12px',
              fontSize: '14px',
              color: '#1a1f36',
              background: '#ffffff'
            }}
          />
        )}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '400px'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '3px solid #e5e7eb',
          borderTopColor: '#2563eb',
          borderRadius: '50%',
          animation: 'spin 0.6s linear infinite'
        }}></div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{
        background: '#ffffff',
        borderRadius: '20px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
        overflow: 'hidden',
        border: '1px solid #f0f2f5'
      }}>
        
        {/* Header */}
        <div style={{
          padding: '24px 28px',
          borderBottom: '1px solid #f0f2f5',
          background: '#fafcff'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '28px' }}>✏️</span>
            <div>
              <h1 style={{ fontSize: '22px', fontWeight: '600', color: '#1a1f36', margin: '0 0 6px 0' }}>
                Edit Candidate
              </h1>
              <p style={{ fontSize: '13px', color: '#6b7280', margin: 0 }}>
                Update candidate information
              </p>
            </div>
          </div>
        </div>

        {/* Message */}
        {message && (
          <div style={{
            margin: '20px 28px 0 28px',
            padding: '12px 16px',
            borderRadius: '12px',
            background: message.includes("successfully") ? '#dcfce7' : '#fee2e2',
            color: message.includes("successfully") ? '#166534' : '#991b1b',
            fontSize: '13px',
            textAlign: 'center'
          }}>
            {message}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ padding: '20px 28px' }}>
            <DetailRow label="Full Name" name="fullName" required />
            <DetailRow label="Email" name="email" type="email" required />
            <DetailRow label="Phone Number" name="phoneNormalized" type="tel" />
            <DetailRow label="Passport Number" name="passportNumber" />
            <DetailRow label="Nationality" name="nationality" />
            <DetailRow label="Date of Birth" name="dob" type="date" />
            <DetailRow 
              label="Status" 
              name="canonicalStatus" 
              options={[
                { value: "ACTIVE", label: "🟢 Active" },
                { value: "HIRED", label: "🔵 Hired" },
                { value: "REJECTED", label: "🔴 Rejected" },
                { value: "INACTIVE", label: "⚫ Inactive" }
              ]}
            />
          </div>

          {/* Buttons */}
          <div style={{
            padding: '20px 28px',
            borderTop: '1px solid #f0f2f5',
            background: '#fafcff',
            display: 'flex',
            gap: '16px',
            flexWrap: 'wrap'
          }}>
            <button
              type="submit"
              disabled={saving}
              style={{
                background: saving ? '#9ca3af' : 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                color: 'white',
                border: 'none',
                padding: '10px 24px',
                borderRadius: '40px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: saving ? 'not-allowed' : 'pointer',
                opacity: saving ? 0.6 : 1
              }}
            >
              {saving ? "Saving..." : "💾 Save Changes"}
            </button>
            
            <button
              type="button"
              onClick={() => navigate(`/candidates/${id}`)}
              style={{
                background: '#f3f4f6',
                color: '#4b5563',
                border: 'none',
                padding: '10px 24px',
                borderRadius: '40px',
                fontSize: '14px',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
              onMouseLeave={(e) => e.target.style.background = '#f3f4f6'}
            >
              ← Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditCandidate;