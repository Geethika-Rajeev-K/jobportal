import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../../services/api";

function ApplicationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    loadApplicationDetails();
  }, [id]);

  const loadApplicationDetails = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/applications/${id}`);
      setApplication(response.data);
      setSelectedStatus(response.data.status || "SUBMITTED");
    } catch (error) {
      console.error("Error loading application:", error);
      setMessage("Failed to load application details");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (newStatus) => {
    setActionLoading(true);
    setMessage("");

    try {
      await api.put(`/applications/${id}`, {
        status: newStatus
      });
      setMessage(`✓ Application status updated to ${newStatus}!`);
      loadApplicationDetails();
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      console.error("Update error:", error);
      setMessage("Failed to update application status");
      setTimeout(() => setMessage(""), 3000);
    } finally {
      setActionLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    if (!selectedStatus) {
      setMessage("Please select a status");
      setTimeout(() => setMessage(""), 3000);
      return;
    }
    await updateStatus(selectedStatus);
    setShowStatusModal(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "—";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusStyle = (status) => {
    const statusMap = {
      'SUBMITTED': { background: '#fef3c7', color: '#92400e', label: '📝 SUBMITTED' },
      'SHORTLISTED': { background: '#dbeafe', color: '#1e40af', label: '⭐ SHORTLISTED' },
      'INTERVIEW': { background: '#e0e7ff', color: '#3730a3', label: '🎯 INTERVIEW' },
      'SELECTED': { background: '#dcfce7', color: '#166534', label: '✅ SELECTED' },
      'HIRED': { background: '#dcfce7', color: '#166534', label: '🎉 HIRED' },
      'REJECTED': { background: '#fee2e2', color: '#991b1b', label: '❌ REJECTED' }
    };
    const style = statusMap[status?.toUpperCase()] || statusMap['SUBMITTED'];
    return {
      display: 'inline-block',
      padding: '6px 16px',
      fontSize: '12px',
      fontWeight: '600',
      borderRadius: '30px',
      background: style.background,
      color: style.color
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
        width: '140px',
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

  const ActionButton = ({ onClick, color, bgColor, children, disabled }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: bgColor,
        color: color,
        border: 'none',
        padding: '8px 20px',
        borderRadius: '40px',
        fontSize: '13px',
        fontWeight: '500',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        transition: 'all 0.2s'
      }}
      onMouseEnter={(e) => {
        if (!disabled) e.target.style.transform = 'translateY(-1px)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0)';
      }}
    >
      {children}
    </button>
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

  if (!application) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '60px',
        background: '#ffffff',
        borderRadius: '20px',
        color: '#6b7280'
      }}>
        Application not found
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
            <span style={{ fontSize: '28px' }}>📋</span>
            <div>
              <h1 style={{ fontSize: '22px', fontWeight: '600', color: '#1a1f36', margin: '0 0 6px 0' }}>
                Application Details
              </h1>
              <p style={{ fontSize: '13px', color: '#6b7280', margin: 0 }}>
                View and manage job application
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
            background: message.includes("✓") ? '#dcfce7' : '#fee2e2',
            color: message.includes("✓") ? '#166534' : '#991b1b',
            fontSize: '13px',
            textAlign: 'center'
          }}>
            {message}
          </div>
        )}

       {/* APPLICATION HERO SECTION */}
<div
  style={{
    padding: "32px"
  }}
>
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: "30px"
    }}
  >
    <div style={{ flex: 1 }}>

      <h1
        style={{
          fontSize: "36px",
          fontWeight: "700",
          color: "#111827",
          marginBottom: "10px"
        }}
      >
        {application.candidate?.fullName}
      </h1>

      <h3
        style={{
          fontSize: "20px",
          color: "#2563eb",
          marginBottom: "20px"
        }}
      >
        {application.job?.title}
      </h3>

      <div
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
          marginBottom: "20px"
        }}
      >
        <span
          style={getStatusStyle(application.status)}
        >
          {application.status}
        </span>
      </div>

      <div
        style={{
          color: "#64748b",
          fontSize: "15px"
        }}
      >
        Applied :
        {" "}
        {formatDate(
          application.appliedAt ||
          application.appliedDate
        )}
      </div>

    </div>
  </div>
</div>



{/* APPLICATION INFORMATION */}
<div
  style={{
    padding: "32px",
    borderTop: "1px solid #eef2f6"
  }}
>
  <h2
    style={{
      fontSize: "26px",
      marginBottom: "24px",
      color: "#111827"
    }}
  >
    Application Information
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
      <strong>Application ID</strong>
      <p>{application.id}</p>
    </div>

    <div>
      <strong>Candidate</strong>
      <p>
        {application.candidate?.fullName}
      </p>
    </div>

    <div>
      <strong>Job Title</strong>
      <p>
        {application.job?.title}
      </p>
    </div>

    <div>
      <strong>Status</strong>
      <p>
        {application.status}
      </p>
    </div>

    <div>
      <strong>Applied Date</strong>
      <p>
        {formatDate(
          application.appliedAt ||
          application.appliedDate
        )}
      </p>
    </div>
  </div>
</div>

{(role === "ADMIN" || role === "CLIENT") && (

  <div
    style={{
      padding: "30px",
      borderTop: "1px solid #eef2f6",
      borderBottom: "1px solid #eef2f6"
    }}
  >
    <h3
      style={{
        fontSize: "20px",
        marginBottom: "20px",
        color: "#111827"
      }}
    >
      Update Application Status
    </h3>

    <div
      style={{
        display: "flex",
        gap: "12px",
        flexWrap: "wrap"
      }}
    >

      <button
        onClick={() => updateStatus("SHORTLISTED")}
        style={{
          background: "#dbeafe",
          color: "#1e40af",
          border: "none",
          padding: "12px 20px",
          borderRadius: "30px",
          cursor: "pointer",
          fontWeight: "600"
        }}
      >
        ⭐ Shortlist
      </button>

      <button
        onClick={() => updateStatus("INTERVIEW")}
        style={{
          background: "#e0e7ff",
          color: "#3730a3",
          border: "none",
          padding: "12px 20px",
          borderRadius: "30px",
          cursor: "pointer",
          fontWeight: "600"
        }}
      >
        🎯 Interview
      </button>

      <button
        onClick={() => updateStatus("SELECTED")}
        style={{
          background: "#dcfce7",
          color: "#166534",
          border: "none",
          padding: "12px 20px",
          borderRadius: "30px",
          cursor: "pointer",
          fontWeight: "600"
        }}
      >
        ✅ Selected
      </button>

      <button
        onClick={() => updateStatus("REJECTED")}
        style={{
          background: "#fee2e2",
          color: "#991b1b",
          border: "none",
          padding: "12px 20px",
          borderRadius: "30px",
          cursor: "pointer",
          fontWeight: "600"
        }}
      >
        ❌ Reject
      </button>

    </div>
  </div>
  

)}
  <button
    onClick={() => navigate("/applications")}
    style={{
      background: "#f3f4f6",
      color: "#4b5563",
      border: "none",
      padding: "12px 28px",
      borderRadius: "40px",
      fontSize: "14px",
      cursor: "pointer",
      fontWeight: "600"
    }}
  >
    ← Back to Applications
  </button>
</div>

      </div>

      
    
  );
}

export default ApplicationDetails;