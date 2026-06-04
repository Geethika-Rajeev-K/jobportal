import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllJobs } from "../../services/jobService";
import { toast } from "react-toastify";

function JobList() {

  const [jobs, setJobs] = useState([]);

  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] = useState("all");

  const navigate = useNavigate();
  const userRole = localStorage.getItem("role");

  useEffect(() => {

    loadJobs();

  }, []);

  const loadJobs = async () => {

    setLoading(true);

    try {

      const response = await getAllJobs();

      setJobs(response.data);

      toast.success(
        "Jobs loaded successfully"
      );

    } catch (error) {

      console.error(error);

      toast.error(
        "Failed to load jobs"
      );

    } finally {

      setLoading(false);

    }
  };

  const filteredJobs = jobs.filter(job => {

    const matchesSearch =

      job.title
        ?.toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        ) ||

      job.client?.name
  ?.toLowerCase()
  .includes(
    searchTerm.toLowerCase()
  );

    const matchesStatus =

      statusFilter === "all" ||

      job.status
        ?.toUpperCase() ===
      statusFilter.toUpperCase();

    return (
      matchesSearch &&
      matchesStatus
    );
  });

  const getStatusStyle = (status) => {

    const isOpen =
      status?.toUpperCase() === "OPEN";
      

    return {

      display: 'inline-block',

      padding: '4px 12px',

      fontSize: '11px',

      fontWeight: '600',

      borderRadius: '30px',

      textTransform: 'uppercase',

      background:
        isOpen
          ? '#dcfce7'
          : '#fee2e2',

      color:
        isOpen
          ? '#166534'
          : '#991b1b'
    };
  };
  const skillChip = {
  background: "#f3f4f6",
  padding: "8px 16px",
  borderRadius: "999px",
  fontSize: "13px",
  color: "#4b5563"
};

  return (

   <div
  style={{
    width: "100%"
  }}
>

      {/* CARD */}
      <div style={{
        background: '#ffffff',
        borderRadius: '20px',
        boxShadow:
          '0 1px 3px rgba(0, 0, 0, 0.05)',
        overflow: 'hidden',
        border: '1px solid #f0f2f5'
      }}>

        {/* HEADER */}
        <div style={{
          padding: '24px 28px',
          borderBottom: '1px solid #f0f2f5',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>

          <div>

            <h1 style={{
              fontSize: '22px',
              fontWeight: '600',
              color: '#1a1f36',
              margin: '0 0 6px 0'
            }}>
              Jobs
            </h1>

            <p style={{
              fontSize: '14px',
              color: '#6b7280',
              margin: 0
            }}>
              Manage all job postings
            </p>

          </div>

         {/* ADD JOB */}
{userRole?.toUpperCase() !== "PARTNER" && (
  <button
    onClick={() => {

      toast.info(
        "Opening Add Job Page"
      );

      navigate("/jobs/add");
    }}
    style={{
      background:
        "linear-gradient(135deg,#2563eb 0%,#1d4ed8 100%)",
      color: "white",
      border: "none",
      padding: "10px 24px",
      borderRadius: "40px",
      fontSize: "14px",
      fontWeight: "500",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "6px"
    }}
  >
    <span
      style={{
        fontSize: "16px"
      }}
    >
      +
    </span>

    Post Job
  </button>
)}

        </div>

        {/* SEARCH + FILTER */}
        <div style={{
          padding: '16px 28px',
          borderBottom: '1px solid #f0f2f5',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          background: '#fafcff'
        }}>

          {/* SEARCH */}
          <div style={{
            position: 'relative',
            flex: 1,
            maxWidth: '320px'
          }}>

            <span style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: '15px',
              color: '#9ca3af'
            }}>
              🔍
            </span>

            <input
              type="text"

              placeholder="Search by title or company..."

              value={searchTerm}

              onChange={(e) =>
                setSearchTerm(
                  e.target.value
                )
              }

              style={{
                width: '100%',
                padding:
                  '10px 16px 10px 42px',
                border:
                  '1px solid #e5e7eb',
                borderRadius: '40px',
                fontSize: '14px',
                color: '#1a1f36',
                background: '#ffffff',
                outline: 'none'
              }}
            />

          </div>

          {/* FILTER */}
          <select
            value={statusFilter}

            onChange={(e) =>
              setStatusFilter(
                e.target.value
              )
            }

            style={{
              padding: '8px 16px',
              border:
                '1px solid #e5e7eb',
              borderRadius: '40px',
              fontSize: '13px',
              color: '#1a1f36',
              background: '#ffffff',
              cursor: 'pointer',
              outline: 'none'
            }}
          >

            <option value="all">
              All Status
            </option>

            <option value="OPEN">
              Open
            </option>

            <option value="CLOSED">
              Closed
            </option>

          </select>

          {/* TOTAL */}
          <div style={{
            fontSize: '13px',
            color: '#6b7280',
            background: '#f3f4f6',
            padding: '6px 16px',
            borderRadius: '30px',
            fontWeight: '500'
          }}>
            Total • {filteredJobs.length}
          </div>

        </div>

        {/* JOB CARDS */}
<div
  style={{
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    background: "#f8fafc"
  }}
>
  {loading ? (
    <div style={{ textAlign: "center", padding: "40px" }}>
      Loading jobs...
    </div>
  ) : filteredJobs.length === 0 ? (
    <div style={{ textAlign: "center", padding: "40px" }}>
      No jobs found
    </div>
  ) : (
    filteredJobs.map((job) => (
      <div
  key={job.id}
  style={{
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "20px",
    padding: "24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.04)"
  }}
>
  <div style={{ flex: 1 }}>

    <h2
      style={{
        fontSize: "24px",
        fontWeight: "700",
        color: "#111827",
        marginBottom: "8px"
      }}
    >
      {job.title}
    </h2>

    <p
      style={{
        fontSize: "17px",
        color: "#2563eb",
        fontWeight: "600",
        marginBottom: "18px"
      }}
    >
      {job.client?.name || "No Client Assigned"}
    </p>

    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "18px",
        marginBottom: "16px",
        color: "#4b5563"
      }}
    >
      <span>
        👥 Vacancies : {job.vacancyCount}
      </span>

      <span>
        👤 Created By :
        {" "}
        {job.createdBy?.fullName || "Admin"}
      </span>

      <span>
        📌 Status :
        {" "}
        {job.status}
      </span>
    </div>

    <p
      style={{
        color: "#6b7280",
        lineHeight: "1.7",
        marginBottom: "18px"
      }}
    >
      {job.description}
    </p>

    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "10px",
        marginBottom: "18px"
      }}
    >
      <span style={skillChip}>
        Client
      </span>

      <span style={skillChip}>
        Vacancy {job.vacancyCount}
      </span>

      <span style={skillChip}>
        {job.status}
      </span>
    </div>

    <span
      style={{
        color: "#6b7280",
        fontSize: "14px"
      }}
    >
      Posted :
      {" "}
      {job.createdAt
        ? new Date(
            job.createdAt
          ).toLocaleDateString()
        : "N/A"}
    </span>

  </div>

  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      gap: "16px"
    }}
  >

    <div
      style={{
        background:
          "linear-gradient(135deg,#dbeafe,#bfdbfe)",
        color: "#1d4ed8",
        padding: "10px 18px",
        borderRadius: "999px",
        fontWeight: "700"
      }}
    >
      Vacancies : {job.vacancyCount}
    </div>

    <span
      style={getStatusStyle(job.status)}
    >
      {job.status}
    </span>

    <Link
      to={`/jobs/${job.id}`}
      style={{
        background:
          "linear-gradient(135deg,#4285F4,#1a73e8)",
        color: "#fff",
        textDecoration: "none",
        padding: "10px 20px",
        borderRadius: "12px",
        fontWeight: "600"
      }}
    >
      View Details
    </Link>

  </div>
</div>
    ))
  )}
</div>

        {/* FOOTER */}
        <div style={{
          padding: '14px 28px',
          borderTop:
            '1px solid #f0f2f5',
          background: '#fafcff',
          fontSize: '12px',
          color: '#6b7280',
          textAlign: 'right'
        }}>
          Showing {filteredJobs.length}
          {" "}of{" "}
          {jobs.length}
          {" "}jobs
        </div>

      </div>

    </div>
  );
}

export default JobList;