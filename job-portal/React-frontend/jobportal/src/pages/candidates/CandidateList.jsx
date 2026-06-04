import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { getAllCandidates }
from "../../services/candidateService";

import { toast }
from "react-toastify";

function CandidateList() {
  const userRole = localStorage.getItem("role");

  const [candidates, setCandidates] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("all");
    

  useEffect(() => {

    loadCandidates();

  }, []);

  const loadCandidates = async () => {

    setLoading(true);

    try {

      const response =
        await getAllCandidates();

      setCandidates(response.data);

      toast.success(
        "Candidates loaded successfully"
      );

    } catch (error) {

      console.error(error);

      toast.error(
        "Failed to load candidates"
      );

    } finally {

      setLoading(false);

    }
  };

  const filteredCandidates =
    candidates.filter(candidate => {

      const matchesSearch =
        candidate.fullName
          ?.toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          ) ||

        candidate.email
          ?.toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      const matchesStatus =
        statusFilter === "all" ||

        candidate.canonicalStatus
          ?.toUpperCase() ===
        statusFilter.toUpperCase();
        

      return (
        matchesSearch &&
        matchesStatus
      );
    });

  const getStatusStyle = (status) => {

    const statusUpper =
      status?.toUpperCase();

    if (statusUpper === "ACTIVE") {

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
      statusUpper === "HIRED"
    ) {

      return {

        display: 'inline-block',

        padding: '4px 12px',

        fontSize: '11px',

        fontWeight: '600',

        borderRadius: '30px',

        textTransform: 'uppercase',

        background: '#dbeafe',

        color: '#1e40af'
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

  return (

    <div
  style={{
    width: "100%"
  }}
>

      {/* CARD */}
      <div
        style={{
          background: '#ffffff',

          borderRadius: '20px',

          boxShadow:
            '0 1px 3px rgba(0, 0, 0, 0.05)',

          overflow: 'hidden',

          border:
            '1px solid #f0f2f5'
        }}
      >

        {/* HEADER */}
    <div
  style={{
    padding: "24px 28px",
    borderBottom: "1px solid #f0f2f5",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px"
  }}
>
 <div>
  <h1>Candidates</h1>
  <p>Manage all candidate profiles</p>
</div>

{userRole !== "CLIENT" && (
  <Link
    to="/candidates/add"
    style={{
      background:
        "linear-gradient(135deg,#2563eb,#1d4ed8)",
      color: "#fff",
      padding: "12px 28px",
      borderRadius: "999px",
      textDecoration: "none",
      fontWeight: "600"
    }}
  >
    + Add Candidate
  </Link>
)}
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

              placeholder="Search by name or email..."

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

            <option value="ACTIVE">
              Active
            </option>

            <option value="HIRED">
              Hired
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
            Total • {filteredCandidates.length}
          </div>

        </div>

      {/* Candidate Cards */}

<div
  style={{
   padding: "28px",
minHeight: "250px",
    display: "grid",
   gridTemplateColumns: "repeat(2,1fr)",
    gap: "20px",
    background: "#fafcff"
  }}
>
  {loading ? (
    <div>Loading candidates...</div>
  ) : filteredCandidates.length === 0 ? (
    <div>No candidates found</div>
  ) : (
    filteredCandidates.map((candidate) => (
      <div
        key={candidate.id}
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "24px",
          padding: "24px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)"
        }}
      >
        {/* Name */}
       <h2
  style={{
    fontSize: "24px",
    fontWeight: "700",
    color: "#111827",
    marginBottom: "12px"
  }}
>
  {candidate.fullName}
</h2>

<p
  style={{
    color: "#4b5563",
    fontSize: "15px",
    marginBottom: "10px"
  }}
>
  📧 {candidate.email || "No Email"}
</p>

<p
  style={{
    color: "#4b5563",
    fontSize: "15px",
    marginBottom: "15px"
  }}
>
  📞 {candidate.phoneNormalized || "No Phone"}
</p>

<span
  style={getStatusStyle(
    candidate.canonicalStatus
  )}
>
  {candidate.canonicalStatus || "ACTIVE"}
</span>

        {/* Footer */}
        <div
          style={{
            marginTop: "25px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <span
            style={{
              color: "#6b7280",
              fontSize: "13px"
            }}
          >
            Candidate Profile
          </span>

          <Link
            to={`/candidates/${candidate.id}`}
            onClick={() =>
              toast.info(
                "Opening Candidate Details"
              )
            }
            style={{
              background:
                "linear-gradient(135deg,#2563eb,#1d4ed8)",
              color: "#fff",
              padding: "10px 20px",
              borderRadius: "999px",
              textDecoration: "none",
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
          Showing {filteredCandidates.length}
          {" "}of{" "}
          {candidates.length}
          {" "}candidates
        </div>

      </div>

    </div>
  );
}

export default CandidateList;