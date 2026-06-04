import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  getAllApplications
} from "../../services/applicationService";

import { toast }
from "react-toastify";

function ApplicationList() {

  const [applications, setApplications] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("all");

  useEffect(() => {

    loadApplications();

  }, []);

  const loadApplications = async () => {

    setLoading(true);

    try {

      const response =
        await getAllApplications();

      setApplications(response.data);

      toast.success(
        "Applications loaded successfully"
      );

    } catch (error) {

      console.error(error);

      toast.error(
        "Failed to load applications"
      );

    } finally {

      setLoading(false);

    }
  };

  const filteredApplications =
    applications.filter(app => {

      const matchesSearch =

        app.candidate?.fullName
          ?.toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          ) ||

        app.job?.title
          ?.toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      const matchesStatus =

        statusFilter === "all" ||

        app.status?.toUpperCase() ===
        statusFilter.toUpperCase();

      return (
        matchesSearch &&
        matchesStatus
      );
    });

  const getStatusStyle = (status) => {

    const statusUpper =
      status?.toUpperCase();

    if (statusUpper === "APPROVED") {

      return {

        display: 'inline-block',

        padding: '4px 12px',

        fontSize: '11px',

        fontWeight: '600',

        borderRadius: '30px',

        textTransform: 'uppercase',

        background: '#dcfce7',

        color: '#166534'
      };

    } else if (
      statusUpper === "REJECTED"
    ) {

      return {

        display: 'inline-block',

        padding: '4px 12px',

        fontSize: '11px',

        fontWeight: '600',

        borderRadius: '30px',

        textTransform: 'uppercase',

        background: '#fee2e2',

        color: '#991b1b'
      };

    } else {

      return {

        display: 'inline-block',

        padding: '4px 12px',

        fontSize: '11px',

        fontWeight: '600',

        borderRadius: '30px',

        textTransform: 'uppercase',

        background: '#fef3c7',

        color: '#92400e'
      };
    }
  };

  const formatDate = (dateString) => {

    if (!dateString) return "—";

    const date =
      new Date(dateString);

    return date.toLocaleDateString();
  };

  return (

   <div
  style={{
    width: "100%"
  }}
>

      {/* CARD */}
      <div
  style={{
    background: "#ffffff",
    borderRadius: "20px",
    overflow: "hidden",
    border: "1px solid #f0f2f5",
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
  }}
>
  

        {/* HEADER */}
        <div
          style={{
            padding: '24px 28px',

            borderBottom:
              '1px solid #f0f2f5',

            display: 'flex',

            justifyContent:
              'space-between',

            alignItems: 'center',

            flexWrap: 'wrap',

            gap: '16px'
          }}
        >

         <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%"
  }}
>
  <div>
    <h1
      style={{
        fontSize: "22px",
        fontWeight: "600",
        color: "#1a1f36",
        margin: "0 0 6px 0"
      }}
    >
      Applications
    </h1>

    <p
      style={{
        fontSize: "14px",
        color: "#6b7280",
        margin: 0
      }}
    >
      Manage all job applications
    </p>
  </div>
      
  <Link
    to="/applications/add"
    style={{
      background:
        "linear-gradient(135deg,#4285F4,#1a73e8)",
      color: "#fff",
      textDecoration: "none",
      padding: "12px 24px",
      borderRadius: "999px",
      fontWeight: "700",
      fontSize: "16px"
    }}
  >
    + Apply Candidate
  </Link>
</div>

        </div>
        

        {/* SEARCH + FILTER */}
        <div
          style={{
            padding: '16px 28px',

            borderBottom:
              '1px solid #f0f2f5',

            display: 'flex',

            justifyContent:
              'space-between',

            alignItems: 'center',

            flexWrap: 'wrap',

            gap: '12px',

            background: '#fafcff'
          }}
        >

          {/* SEARCH */}
          <div
            style={{
              position: 'relative',

              flex: 1,

              maxWidth: '320px'
            }}
          >

            <span
              style={{
                position: 'absolute',

                left: '14px',

                top: '50%',

                transform:
                  'translateY(-50%)',

                fontSize: '15px',

                color: '#9ca3af'
              }}
            >
              🔍
            </span>

            <input
              type="text"

              placeholder="Search by candidate or job..."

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

            <option value="PENDING">
              Pending
            </option>

            <option value="APPROVED">
              Approved
            </option>

            <option value="REJECTED">
              Rejected
            </option>

          </select>

          {/* TOTAL */}
          <div
            style={{
              fontSize: '13px',

              color: '#6b7280',

              background: '#f3f4f6',

              padding: '6px 16px',

              borderRadius: '30px',

              fontWeight: '500'
            }}
          >
            Total • {filteredApplications.length}
          </div>

        </div>
{/* Application Cards */}

<div
  style={{
    padding: "30px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    background: "#fafcff"
  }}
>
  {loading ? (
    <div>Loading applications...</div>
  ) : filteredApplications.length === 0 ? (
    <div>No applications found</div>
  ) : (
    filteredApplications.map((application) => (
      <div
  key={application.id}
  style={{
    background: "#fff",
    border: "1px solid #dbe3ef",
    borderRadius: "24px",
    padding: "24px 28px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: "200px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.03)"
  }}
>
  {/* LEFT */}
  <div style={{ flex: 1 }}>

    <h2
      style={{
        fontSize: "24px",
        fontWeight: "700",
        color: "#111827",
        marginBottom: "8px"
      }}
    >
      {application.job?.title}
    </h2>

    <p
      style={{
        fontSize: "18px",
        color: "#2563eb",
        fontWeight: "600",
        marginBottom: "16px"
      }}
    >
      {application.candidate?.fullName}
    </p>

    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "25px",
        marginBottom: "16px",
        color: "#475569"
      }}
    >
      <span>
        📧 {application.candidate?.email || "No Email"}
      </span>

      <span>
        💼 {application.job?.title}
      </span>

      <span>
        📌 {application.status}
      </span>
    </div>

    <div
      style={{
        display: "flex",
        gap: "10px",
        marginBottom: "18px"
      }}
    >
      <span
        style={{
          background: "#f3f4f6",
          padding: "8px 16px",
          borderRadius: "999px"
        }}
      >
        Application
      </span>

      <span
        style={{
          background: "#f3f4f6",
          padding: "8px 16px",
          borderRadius: "999px"
        }}
      >
        Candidate
      </span>

      <span
        style={{
          background: "#f3f4f6",
          padding: "8px 16px",
          borderRadius: "999px"
        }}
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
      {formatDate(application.appliedDate)}
    </div>

  </div>

  {/* RIGHT */}
  <div
  style={{
    width: "220px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "12px"
  }}
>

    <div
      style={{
        background: "#dbeafe",
        color: "#2563eb",
        padding: "12px 22px",
        borderRadius: "999px",
        fontWeight: "700",
        fontSize: "18px"
      }}
    >
      {application.status}
    </div>
  </div>
  <Link
  to={`/applications/${application.id}`}
  style={{
    background:
      "linear-gradient(135deg,#4285F4,#1a73e8)",
    color: "#fff",
    textDecoration: "none",
    padding: "14px 30px",
    borderRadius: "14px",
    fontWeight: "700",
    fontSize: "16px",
    width: "180px",
    textAlign: "center"
  }}
>
  View Details
</Link>
</div>
    ))
  )}
</div>

        {/* FOOTER */}
        <div
          style={{
            padding: '14px 28px',

            borderTop:
              '1px solid #f0f2f5',

            background: '#fafcff',

            fontSize: '12px',

            color: '#6b7280',

            textAlign: 'right'
          }}
        >
          Showing {filteredApplications.length}
          {" "}of{" "}
          {applications.length}
          {" "}applications
        </div>

      </div>

    </div>
  );
}

export default ApplicationList;