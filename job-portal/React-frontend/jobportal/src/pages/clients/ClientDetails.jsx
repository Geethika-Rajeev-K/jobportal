import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  getClientById,
  blockClient,
  unblockClient
} from "../../services/clientService";


function ClientDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [client, setClient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClientDetails();
  }, [id]);

  const loadClientDetails = async () => {
    setLoading(true);
    try {
      const response = await getClientById(id);
      setClient(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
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
    const isActive = status?.toUpperCase() === "ACTIVE";
    return {
      display: 'inline-block',
      padding: '4px 14px',
      fontSize: '12px',
      fontWeight: '600',
      borderRadius: '40px',
      background: isActive ? '#dcfce7' : '#fee2e2',
      color: isActive ? '#166534' : '#991b1b'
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
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (!client) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '60px',
        background: '#ffffff',
        borderRadius: '24px',
        color: '#64748b'
      }}>
        Client not found
      </div>
    );
  }

return (
  <div
    style={{
      maxWidth: "700px",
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
        padding: "24px",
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
          {client.name?.charAt(0)?.toUpperCase()}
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
            {client.name}
          </h1>

          <p
            style={{
              color: "#64748b",
              fontSize: "16px"
            }}
          >
            Client Profile Information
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
          marginBottom: "25px",
          color: "#1e293b"
        }}
      >
        Basic Information
      </h2>

      {/* NAME */}
      <div style={{ marginBottom: "25px" }}>
        <label
          style={{
            display: "block",
            fontWeight: "600",
            marginBottom: "8px"
          }}
        >
          Client Name
        </label>

        <div
          style={{
            padding: "18px 20px",
            border: "1px solid #dbe2ea",
            borderRadius: "16px",
            background: "#fafafa"
          }}
        >
          {client.name || "N/A"}
        </div>
      </div>

      {/* EMAIL */}
      <div style={{ marginBottom: "25px" }}>
        <label
          style={{
            display: "block",
            fontWeight: "600",
            marginBottom: "8px"
          }}
        >
          Email Address
        </label>

        <div
          style={{
            padding: "18px 20px",
            border: "1px solid #dbe2ea",
            borderRadius: "16px",
            background: "#fafafa"
          }}
        >
          {client.contactEmail || "N/A"}
        </div>
      </div>

      {/* PHONE */}
      <div style={{ marginBottom: "25px" }}>
        <label
          style={{
            display: "block",
            fontWeight: "600",
            marginBottom: "8px"
          }}
        >
          Mobile Number
        </label>

        <div
          style={{
            padding: "18px 20px",
            border: "1px solid #dbe2ea",
            borderRadius: "16px",
            background: "#fafafa"
          }}
        >
          {client.contactPhone || "N/A"}
        </div>
      </div>

      {/* STATUS */}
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
          style={{
            display: "inline-block",
            padding: "10px 18px",
            borderRadius: "30px",
            background:
              client.status === "active"
                ? "#dcfce7"
                : "#fee2e2",
            color:
              client.status === "active"
                ? "#166534"
                : "#991b1b",
            fontWeight: "600"
          }}
        >
          {client.status}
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
          <strong>Client ID</strong>
          <p>{client.id}</p>
        </div>

        <div>
          <strong>Created Date</strong>
          <p>
            {client.createdAt
              ? new Date(
                  client.createdAt
                ).toLocaleString()
              : "N/A"}
          </p>
        </div>

        <div>
          <strong>Partner Status</strong>
          <p>
            {client.isPartner
              ? "Converted Partner"
              : "Normal Client"}
          </p>
        </div>
      </div>
    </div>

{/* ACTIONS */}
<div
  style={{
    padding: "30px 40px",
    borderTop: "1px solid #f1f5f9",
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap"
  }}
>
  <button
    onClick={() =>
      navigate(`/clients/edit/${client.id}`)
    }
    style={{
      background:
        "linear-gradient(135deg,#2563eb,#1d4ed8)",
      color: "#fff",
      border: "none",
      padding: "14px 32px",
      borderRadius: "12px",
      cursor: "pointer",
      fontWeight: "600"
    }}
  >
    ✏ Edit Client
  </button>

  <button
    onClick={async () => {
      if (!window.confirm("Block this client?"))
        return;

      try {

        await blockClient(client.id);

        alert(
          "Client blocked successfully"
        );

        loadClientDetails();

      } catch (error) {

        console.error(error);

        alert(
          "Failed to block client"
        );
      }
    }}
    style={{
      background:
        "linear-gradient(135deg,#ef4444,#dc2626)",
      color: "#fff",
      border: "none",
      padding: "14px 32px",
      borderRadius: "12px",
      cursor: "pointer",
      fontWeight: "600"
    }}
  >
    🚫 Block Client
  </button>

<button
  onClick={async () => {

    if (
      !window.confirm(
        "Unblock this client?"
      )
    )
      return;

    try {

      await unblockClient(
        client.id
      );

      alert(
        "Client unblocked successfully"
      );

      loadClientDetails();

    } catch (error) {

      console.error(error);

      alert(
        "Failed to unblock client"
      );
    }
  }}
  style={{
    background:
      "linear-gradient(135deg,#22c55e,#16a34a)",
    color: "#fff",
    border: "none",
    padding: "14px 32px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "600"
  }}
>
  ✅ Unblock Client
</button>
  <button
    onClick={() => navigate("/clients")}
    style={{
      background:
        "linear-gradient(135deg,#2563eb,#1d4ed8)",
      color: "#fff",
      border: "none",
      padding: "14px 32px",
      borderRadius: "12px",
      cursor: "pointer",
      fontWeight: "600"
    }}
  >
    ← Back to Clients
  </button>
</div>
  </div>
);
}

export default ClientDetails;