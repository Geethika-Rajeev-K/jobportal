import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

function CandidateDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showJobModal, setShowJobModal] = useState(false);
  const [partners, setPartners] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [selectedPartner, setSelectedPartner] = useState("");
  const [selectedJob, setSelectedJob] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    loadCandidateDetails();
    loadPartners();
    loadJobs();
  }, [id]);

  const loadCandidateDetails = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/candidates/${id}`);
      setCandidate(response.data);
    } catch (error) {
      console.error("Error loading candidate:", error);
      setMessage("Failed to load candidate details");
    } finally {
      setLoading(false);
    }
  };

  const loadPartners = async () => {
    try {
      // FIXED: Added /api/ prefix to match backend
      const response = await api.get("/api/partners");
      setPartners(response.data || []);
    } catch (error) {
      console.error("Error loading partners:", error);
      setPartners([]);
    }
  };

  const loadJobs = async () => {
    try {
      const response = await api.get("/jobs");
      setJobs(response.data || []);
    } catch (error) {
      console.error("Error loading jobs:", error);
      setJobs([]);
    }
  };

  const handleAssignToPartner = async () => {
    if (!selectedPartner) {
      setMessage("Please select a partner");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    setActionLoading(true);
    setMessage("");

    try {
      await api.post(`/candidates/${id}/assign?partnerId=${selectedPartner}`);
      setMessage("✓ Candidate assigned to partner successfully!");
      setShowAssignModal(false);
      setSelectedPartner("");
      loadCandidateDetails();
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      console.error("Assign error:", error);
      if (error.response?.status === 403) {
        setMessage("Session expired. Please refresh the page.");
      } else if (error.response?.status === 404) {
        setMessage("API endpoint not found. Please check backend.");
      } else {
        setMessage("Failed to assign candidate");
      }
      setTimeout(() => setMessage(""), 3000);
    } finally {
      setActionLoading(false);
    }
  };

  const handleApplyForJob = async () => {
    if (!selectedJob) {
      setMessage("Please select a job");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    setActionLoading(true);
    setMessage("");

    try {
      await api.post("/applications/create", {
        candidateId: id,
        jobId: selectedJob
      });
      setMessage("✓ Application submitted successfully!");
      setShowJobModal(false);
      setSelectedJob("");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      console.error("Application error:", error);
      if (error.response?.status === 403) {
        setMessage("Session expired. Please refresh the page.");
      } else if (error.response?.status === 404) {
        setMessage("API endpoint not found. Please check backend.");
      } else {
        setMessage("Failed to submit application");
      }
      setTimeout(() => setMessage(""), 3000);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteCandidate = async () => {
    if (window.confirm(`Are you sure you want to delete ${candidate?.fullName}?`)) {
      try {
        await api.delete(`/candidates/${id}`);
        setMessage("✓ Candidate deleted successfully!");
        setTimeout(() => {
          navigate("/candidates");
        }, 2000);
      } catch (error) {
        console.error("Delete error:", error);
        setMessage("Failed to delete candidate");
        setTimeout(() => setMessage(""), 3000);
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "—";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusStyle = (status) => {
    const isActive = status?.toUpperCase() === "ACTIVE";
    return {
      display: 'inline-block',
      padding: '4px 14px',
      fontSize: '12px',
      fontWeight: '600',
      borderRadius: '30px',
      background: isActive ? '#dcfce7' : '#fee2e2',
      color: isActive ? '#166534' : '#991b1b'
    };
  };

  const DetailRow = ({ label, value }) => (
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
        flexShrink: 0
      }}>
        {label}
      </div>
      <div style={{
        flex: 1,
        fontSize: '14px',
        color: '#1a1f36',
        fontWeight: '500',
        wordBreak: 'break-all'
      }}>
        {value || "—"}
      </div>
    </div>
  );

  const Modal = ({ isOpen, onClose, title, children, onConfirm }) => {
    if (!isOpen) return null;
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}>
        <div style={{
          background: 'white',
          borderRadius: '20px',
          width: '90%',
          maxWidth: '450px',
          overflow: 'hidden'
        }}>
          <div style={{
            padding: '20px 24px',
            borderBottom: '1px solid #f0f2f5',
            background: '#fafcff'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1a1f36', margin: 0 }}>{title}</h3>
          </div>
          <div style={{ padding: '24px' }}>
            {children}
          </div>
          <div style={{
            padding: '16px 24px',
            borderTop: '1px solid #f0f2f5',
            display: 'flex',
            gap: '12px',
            justifyContent: 'flex-end'
          }}>
            <button onClick={onClose} style={{
              background: '#f3f4f6',
              color: '#4b5563',
              border: 'none',
              padding: '8px 20px',
              borderRadius: '40px',
              cursor: 'pointer'
            }}>Cancel</button>
            <button onClick={onConfirm} disabled={actionLoading} style={{
              background: actionLoading ? '#9ca3af' : 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
              color: 'white',
              border: 'none',
              padding: '8px 20px',
              borderRadius: '40px',
              cursor: actionLoading ? 'not-allowed' : 'pointer',
              opacity: actionLoading ? 0.6 : 1
            }}>
              {actionLoading ? "Processing..." : "Confirm"}
            </button>
          </div>
        </div>
      </div>
    );
  };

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

  if (!candidate) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '60px',
        background: '#ffffff',
        borderRadius: '20px',
        color: '#6b7280'
      }}>
        Candidate not found
      </div>
    );
  }

  const ProfileField = ({ label, value }) => (
  <div style={{ marginBottom: "25px" }}>
    <label
      style={{
        display: "block",
        fontWeight: "600",
        marginBottom: "8px"
      }}
    >
      {label}
    </label>

    <div
      style={{
        padding: "18px 20px",
        border: "1px solid #dbe2ea",
        borderRadius: "16px",
        background: "#fafafa"
      }}
    >
      {value || "N/A"}
    </div>
  </div>
);

const actionButtonStyle = {
  background:
    "linear-gradient(135deg,#2563eb,#1d4ed8)",
  color: "#ffffff",
  border: "none",
  padding: "14px 30px",
  borderRadius: "12px",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "14px"
};
 return (
  <div
    style={{
      maxWidth: "800px",
      margin: "0 auto",
      background: "#ffffff",
      borderRadius: "24px",
      overflow: "hidden",
      border: "1px solid #e5e7eb",
      boxShadow: "0 4px 20px rgba(0,0,0,0.05)"
    }}
  >
    {/* HEADER */}
    <div
      style={{
        padding: "40px",
        borderBottom: "1px solid #f1f5f9"
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px"
        }}
      >
        <div
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "20px",
            background: "#2563eb",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "32px",
            fontWeight: "700"
          }}
        >
          {candidate.fullName?.charAt(0)?.toUpperCase()}
        </div>

        <div>
          <h1
            style={{
              fontSize: "32px",
              fontWeight: "700",
              color: "#0f172a",
              marginBottom: "6px"
            }}
          >
            {candidate.fullName}
          </h1>

          <p
            style={{
              color: "#64748b",
              fontSize: "16px"
            }}
          >
            Candidate Profile Information
          </p>
        </div>
      </div>
    </div>

    {/* BASIC INFO */}
    <div style={{ padding: "40px" }}>
      <h2
        style={{
          fontSize: "22px",
          fontWeight: "600",
          marginBottom: "25px"
        }}
      >
        Basic Information
      </h2>

      <ProfileField
        label="Full Name"
        value={candidate.fullName}
      />

      <ProfileField
        label="Email Address"
        value={candidate.email}
      />

      <ProfileField
        label="Phone Number"
        value={candidate.phoneNormalized}
      />

      <ProfileField
        label="Passport Number"
        value={candidate.passportNumber}
      />

      <ProfileField
        label="Nationality"
        value={candidate.nationality}
      />

      <ProfileField
        label="Date Of Birth"
        value={formatDate(candidate.dob)}
      />

      <div style={{ marginBottom: "25px" }}>
        <label
          style={{
            display: "block",
            fontWeight: "600",
            marginBottom: "8px"
          }}
        >
          Status
        </label>

        <span
          style={getStatusStyle(
            candidate.canonicalStatus
          )}
        >
          {candidate.canonicalStatus}
        </span>
      </div>
    </div>

    {/* ACCOUNT INFO */}
    <div
      style={{
        padding: "40px",
        borderTop: "1px solid #f1f5f9"
      }}
    >
      <h2
        style={{
          fontSize: "22px",
          fontWeight: "600",
          marginBottom: "25px"
        }}
      >
        Account Information
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px"
        }}
      >
        <div>
          <strong>Candidate ID</strong>
          <p>{candidate.id}</p>
        </div>

        <div>
          <strong>Created By Partner</strong>
          <p>
            {candidate.createdByPartner?.name ||
              "N/A"}
          </p>
        </div>

        <div>
          <strong>Created By User</strong>
          <p>
            {candidate.createdByUser?.email ||
              "N/A"}
          </p>
        </div>

        <div>
          <strong>Created Date</strong>
          <p>
            {formatDate(candidate.createdAt)}
          </p>
        </div>
      </div>
    </div>

    {/* ACTION BUTTONS */}
    <div
      style={{
        padding: "30px 40px",
        borderTop: "1px solid #f1f5f9",
        display: "flex",
        gap: "12px",
        justifyContent: "center",
        flexWrap: "wrap"
      }}
    >

      <button
  onClick={() =>
    navigate(`/candidates/edit/${candidate.id}`)
  }
  style={actionButtonStyle}
>
  ✏ Edit Candidate
</button>
      <button
  onClick={() => setShowAssignModal(true)}
  style={actionButtonStyle}
>
  🤝 Assign Partner
</button>

      <button
        onClick={() => setShowJobModal(true)}
        style={actionButtonStyle}
      >
        📌 Apply Job
      </button>

      <button
        onClick={handleDeleteCandidate}
        style={actionButtonStyle}
      >
        🗑️ Delete
      </button>

      <button
        onClick={() => navigate("/candidates")}
        style={actionButtonStyle}
      >
        ← Back
      </button>
    </div>
 {/* ASSIGN PARTNER MODAL */}
<Modal
  isOpen={showAssignModal}
  onClose={() => setShowAssignModal(false)}
  title="Assign Partner"
  onConfirm={handleAssignToPartner}
>
  <select
    value={selectedPartner}
    onChange={(e) =>
      setSelectedPartner(e.target.value)
    }
    style={{
      width: "100%",
      padding: "12px",
      border: "1px solid #d1d5db",
      borderRadius: "10px"
    }}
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
</Modal>

{/* APPLY JOB MODAL */}
<Modal
  isOpen={showJobModal}
  onClose={() => setShowJobModal(false)}
  title="Apply Candidate To Job"
  onConfirm={handleApplyForJob}
>
  <select
    value={selectedJob}
    onChange={(e) =>
      setSelectedJob(e.target.value)
    }
    style={{
      width: "100%",
      padding: "12px",
      border: "1px solid #d1d5db",
      borderRadius: "10px"
    }}
  >
    <option value="">
      Select Job
    </option>

    {jobs.map((job) => (
      <option
        key={job.id}
        value={job.id}
      >
        {job.title}
      </option>
    ))}
  </select>
</Modal>

</div>
);
}

export default CandidateDetails;