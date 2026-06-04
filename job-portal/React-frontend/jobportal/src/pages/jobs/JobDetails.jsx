import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getJobById,
  closeJob,
  assignJobToPartner,
  getJobApplications
} from "../../services/jobService";

import { getAllPartners } from "../../services/partnerService";

import { toast } from "react-toastify";

function JobDetails() {
  
  const { id } = useParams();

const navigate = useNavigate();

const userRole = localStorage.getItem("role");
const [job, setJob] = useState(null);



  const [loading, setLoading] = useState(true);

  const [showAssignModal, setShowAssignModal] = useState(false);

  const [partners, setPartners] = useState([]);

  const [selectedPartner, setSelectedPartner] = useState("");

  const [assigning, setAssigning] = useState(false);

  const [closing, setClosing] = useState(false);

  const [applications, setApplications] = useState(null);

  useEffect(() => {

    loadJobDetails();

    loadPartners();

    loadApplications();

  }, [id]);

  const loadJobDetails = async () => {

    setLoading(true);

    try {

      const response = await getJobById(id);

      setJob(response.data);

    } catch (error) {

      console.error(error);

      toast.error("Failed to load job details");

    } finally {

      setLoading(false);
    }
  };

  const loadPartners = async () => {

    try {

      const response = await getAllPartners();

      setPartners(response.data);

    } catch (error) {

      console.error(error);

      toast.error("Failed to load partners");
    }
  };

  const loadApplications = async () => {

    try {

      const response = await getJobApplications(id);

      setApplications(response.data);

    } catch (error) {

      console.error(error);

      toast.error("Failed to load applications");
    }
  };

  /* CLOSE JOB */
  const handleCloseJob = async () => {

    setClosing(true);

    try {

      await closeJob(id);

      toast.success("Job closed successfully");

      loadJobDetails();

    } catch (error) {

      console.error(error);

      toast.error("Failed to close job");

    } finally {

      setClosing(false);
    }
  };

  /* ASSIGN PARTNER */
  const handleAssignPartner = async () => {

    if (!selectedPartner) {

      toast.warning("Please select a partner");

      return;
    }

    setAssigning(true);

    try {

      await assignJobToPartner(id, selectedPartner);

      toast.success("Partner assigned successfully");

      setShowAssignModal(false);

      setSelectedPartner("");

      loadJobDetails();

    } catch (error) {

      console.error(error);

      toast.error("Failed to assign partner");

    } finally {

      setAssigning(false);
    }
  };

  const formatDate = (dateString) => {

    if (!dateString) return "—";

    const date = new Date(dateString);

    return date.toLocaleDateString(
      'en-US',
      {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }
    );
  };

  const getStatusStyle = (status) => {

    const isOpen =
      status?.toUpperCase() === "OPEN";

    const isClosed =
      status?.toUpperCase() === "CLOSED";

    return {

      display: 'inline-block',

      padding: '4px 14px',

      fontSize: '12px',

      fontWeight: '600',

      borderRadius: '40px',

      background:
        isOpen
          ? '#dcfce7'
          : isClosed
          ? '#fee2e2'
          : '#f1f5f9',

      color:
        isOpen
          ? '#166534'
          : isClosed
          ? '#991b1b'
          : '#64748b'
    };
  };

  const DetailRow = ({ label, value }) => (

    <div style={{
      display: 'flex',
      padding: '14px 0',
      borderBottom: '1px solid #f1f5f9',
      alignItems: 'flex-start'
    }}>

      <div style={{
        width: '140px',
        fontSize: '13px',
        fontWeight: '500',
        color: '#64748b',
        flexShrink: 0
      }}>
        {label}
      </div>

      <div style={{
        flex: 1,
        fontSize: '14px',
        color: '#1e293b',
        fontWeight: '500',
        wordBreak: 'break-all'
      }}>
        {value || "—"}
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
          border: '3px solid #e2e8f0',
          borderTopColor: '#3b82f6',
          borderRadius: '50%',
          animation: 'spin 0.6s linear infinite'
        }}></div>

      </div>
    );
  }

  if (!job) {

    return (

      <div style={{
        textAlign: 'center',
        padding: '60px',
        background: '#ffffff',
        borderRadius: '24px',
        color: '#64748b'
      }}>
        Job not found
      </div>
    );
  }

  const isJobOpen =
    job.status?.toUpperCase() === "OPEN";

  return (

    <div style={{
      maxWidth: '800px',
      margin: '0 auto'
    }}>

      <div style={{
        background: '#ffffff',
        borderRadius: '24px',
        boxShadow:
          '0 1px 3px rgba(0, 0, 0, 0.05)',
        overflow: 'hidden'
      }}>

        {/* HEADER */}
        <div style={{
          padding: '24px 28px',
          borderBottom: '1px solid #eef2f6',
          background: '#fafcff'
        }}>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>

            <span style={{
              fontSize: '28px'
            }}>
              💼
            </span>

            <div>

              <h1 style={{
                fontSize: '22px',
                fontWeight: '600',
                color: '#1e293b',
                margin: 0
              }}>
                Job Details
              </h1>

              <p style={{
                fontSize: '13px',
                color: '#64748b',
                marginTop: '4px'
              }}>
                View job posting information
              </p>

            </div>

          </div>

        </div>

        {/* JOB HERO SECTION */}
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
        {job.title}
      </h1>

      <h3
        style={{
          fontSize: "20px",
          color: "#2563eb",
          marginBottom: "20px"
        }}
      >
        {job.client?.name || "No Client Assigned"}
      </h3>

      <div
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
          marginBottom: "20px"
        }}
      >
        <span style={getStatusStyle(job.status)}>
          {job.status}
        </span>

        <span
          style={{
            background: "#eef2ff",
            color: "#4338ca",
            padding: "6px 14px",
            borderRadius: "999px",
            fontWeight: "600"
          }}
        >
          Vacancies : {job.vacancyCount}
        </span>
      </div>

      <div
        style={{
          color: "#64748b",
          fontSize: "15px"
        }}
      >
        Posted :
        {" "}
        {formatDate(job.createdAt)}
      </div>

    </div>
  </div>
</div>

{/* DESCRIPTION */}
<div
  style={{
    padding: "32px",
    borderTop: "1px solid #eef2f6"
  }}
>
  <h2
    style={{
      fontSize: "26px",
      marginBottom: "20px",
      color: "#111827"
    }}
  >
    Job Description
  </h2>

  <p
    style={{
      lineHeight: "1.9",
      color: "#475569",
      fontSize: "16px"
    }}
  >
    {job.description || "No description available"}
  </p>
</div>

{/* JOB INFORMATION */}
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
    Job Information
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
      <strong>Job ID</strong>
      <p>{job.id}</p>
    </div>

    <div>
      <strong>Status</strong>
      <p>{job.status}</p>
    </div>

    <div>
      <strong>Vacancies</strong>
      <p>{job.vacancyCount}</p>
    </div>

    <div>
      <strong>Created By</strong>
      <p>
        {job.createdBy?.fullName ||
          "Admin"}
      </p>
    </div>

    <div>
      <strong>Applications</strong>
      <p>{applications}</p>
    </div>

    <div>
      <strong>Created Date</strong>
      <p>
        {formatDate(job.createdAt)}
      </p>
    </div>

  </div>
</div>
       {/* BUTTONS */}
<div
  style={{
    padding: "20px 28px",
    borderTop: "1px solid #eef2f6",
    background: "#fafcff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "16px",
    flexWrap: "wrap"
  }}
>
{userRole !== "PARTNER" && (
  <button
    onClick={() =>
      navigate(`/jobs/edit/${job.id}`)
    }
    style={{
      background:
        "linear-gradient(135deg,#2563eb,#1d4ed8)",
      color: "#ffffff",
      border: "none",
      minWidth: "180px",
      height: "48px",
      borderRadius: "40px",
      fontWeight: "600",
      cursor: "pointer"
    }}
  >
    ✏ Edit Job
  </button>
)}

  {/* ASSIGN */}
  <button
    onClick={() => {
      toast.info("Opening Assign Partner");
      setShowAssignModal(true);
    }}
    disabled={!isJobOpen}
    style={{
      background:
        !isJobOpen
          ? "#9ca3af"
          : "#f1f5f9",
      color:
        !isJobOpen
          ? "#ffffff"
          : "#475569",
      border: "none",
      minWidth: "180px",
      height: "48px",
      borderRadius: "40px",
      cursor:
        !isJobOpen
          ? "not-allowed"
          : "pointer"
    }}
  >
    🤝 Assign Partner
  </button>

  {/* CLOSE */}
  {isJobOpen && (
    <button
      onClick={handleCloseJob}
      disabled={closing}
      style={{
        background:
          closing
            ? "#93c5fd"
            : "#2563eb",
        color: "#ffffff",
        border: "none",
        minWidth: "180px",
        height: "48px",
        borderRadius: "40px",
        fontWeight: "600",
        cursor:
          closing
            ? "not-allowed"
            : "pointer"
      }}
    >
      {closing
        ? "Closing..."
        : "🔒 Close Job"}
    </button>
  )}

  {/* BACK */}
  <button
    onClick={() => {
      toast.info("Returning to Jobs");
      navigate("/jobs");
    }}
    style={{
      background: "#f1f5f9",
      color: "#475569",
      border: "none",
      minWidth: "180px",
      height: "48px",
      borderRadius: "40px",
      cursor: "pointer"
    }}
  >
    ← Back to Jobs
  </button>

</div>

      </div>

      {/* ASSIGN MODAL */}
      {showAssignModal && (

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
            background: '#ffffff',
            borderRadius: '24px',
            width: '90%',
            maxWidth: '450px',
            overflow: 'hidden'
          }}>

            <div style={{
              padding: '20px 24px',
              borderBottom: '1px solid #eef2f6'
            }}>

              <h2 style={{
                fontSize: '18px',
                margin: 0
              }}>
                Assign Partner
              </h2>

            </div>

            <div style={{
              padding: '24px'
            }}>

              <select
                value={selectedPartner}
                onChange={(e) =>
                  setSelectedPartner(
                    e.target.value
                  )
                }
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border:
                    '1px solid #e2e8f0',
                  borderRadius: '12px'
                }}
              >

                <option value="">
                  -- Select Partner --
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

            </div>

            <div style={{
              padding: '16px 24px',
              borderTop: '1px solid #eef2f6',
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '12px'
            }}>

              <button
                onClick={() => {

                  toast.info("Cancelled");

                  setShowAssignModal(false);

                  setSelectedPartner("");
                }}
                style={{
                  background: '#f1f5f9',
                  border: 'none',
                  padding: '8px 20px',
                  borderRadius: '40px',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
                
              <button
                onClick={handleAssignPartner}
                disabled={assigning}
                style={{
                  background: '#3b82f6',
                  color: '#ffffff',
                  border: 'none',
                  padding: '8px 20px',
                  borderRadius: '40px',
                  cursor: 'pointer'
                }}
              >
                {assigning
                  ? "Assigning..."
                  : "Assign"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default JobDetails;