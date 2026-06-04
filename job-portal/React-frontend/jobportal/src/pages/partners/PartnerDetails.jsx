import { useEffect, useState } from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";


import {
  getPartnerById,
  convertPartnerToClient,
  blockPartner,
  unblockPartner
} from "../../services/partnerService";

import { toast } from "react-toastify";

function PartnerDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [partner, setPartner] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [makingClient, setMakingClient] =
    useState(false);

  useEffect(() => {

    loadPartner();

  }, [id]);

  const loadPartner = async () => {

    try {

      const response =
        await getPartnerById(id);

      setPartner(response.data);

    } catch (error) {

      console.error(error);

      toast.error(
        "Failed to load partner details"
      );

    } finally {

      setLoading(false);

    }
  };

  /* CONVERT PARTNER TO CLIENT */
  const handleMakeClient = async () => {

    try {

      setMakingClient(true);

      toast.info(
        "Converting Partner to Client..."
      );

      await convertPartnerToClient(
        partner.id
      );

      toast.success(
        "Partner converted to Client successfully"
      );

      loadPartner();

    } catch (error) {

      console.error(error);

      toast.error(
        error.response?.data ||
        "Failed to convert Partner"
      );

    } finally {

      setMakingClient(false);

    }
  };

  const isActive = (status) => {

    return (
      status?.toUpperCase() === "ACTIVE"
    );

  };

  /* LOADING */
  if (loading) {

    return (

      <div
        style={{
          textAlign: "center",
          padding: "80px"
        }}
      >
        Loading...
      </div>

    );
  }

  /* NOT FOUND */
  if (!partner) {

    return (

      <div
        style={{
          textAlign: "center",
          padding: "80px"
        }}
      >
        Partner not found
      </div>

    );
  }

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
          {partner.name?.charAt(0)?.toUpperCase()}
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
            {partner.name}
          </h1>

          <p
            style={{
              color: "#64748b",
              fontSize: "16px"
            }}
          >
            Partner Profile Information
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

      <div style={{ marginBottom: "25px" }}>
        <label
          style={{
            display: "block",
            fontWeight: "600",
            marginBottom: "8px"
          }}
        >
          Partner Name
        </label>

        <div
          style={{
            padding: "18px 20px",
            border: "1px solid #dbe2ea",
            borderRadius: "16px",
            background: "#fafafa"
          }}
        >
          {partner.name || "N/A"}
        </div>
      </div>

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
          {partner.contactEmail || "N/A"}
        </div>
      </div>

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
          {partner.contactPhone || "N/A"}
        </div>
      </div>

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
              partner.status === "active"
                ? "#dcfce7"
                : "#fee2e2",
            color:
              partner.status === "active"
                ? "#166534"
                : "#991b1b",
            fontWeight: "600"
          }}
        >
          {partner.status}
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
          <strong>Partner ID</strong>
          <p>{partner.id}</p>
        </div>

        <div>
          <strong>Created Date</strong>
          <p>
            {partner.createdAt
              ? new Date(
                  partner.createdAt
                ).toLocaleString()
              : "N/A"}
          </p>
        </div>

        <div>
          <strong>Client Status</strong>
          <p>
            {partner.isClient
              ? "Converted Client"
              : "Normal Partner"}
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
      navigate(`/partners/edit/${partner.id}`)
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
    ✏ Edit Partner
  </button>

  <button
    onClick={async () => {

      if (!window.confirm(
        "Block this partner?"
      )) return;

      try {

        const { blockPartner } =
          await import(
            "../../services/partnerService"
          );

        await blockPartner(
          partner.id
        );

        toast.success(
          "Partner blocked successfully"
        );

        loadPartner();

      } catch (error) {

        console.error(error);

        toast.error(
          "Failed to block partner"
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
    🚫 Block Partner
  </button>

  <button
  onClick={async () => {

    if (
      !window.confirm(
        "Unblock this partner?"
      )
    ) return;

    try {

      await unblockPartner(
        partner.id
      );

      toast.success(
        "Partner unblocked successfully"
      );

      loadPartner();

    } catch (error) {

      console.error(error);

      toast.error(
        "Failed to unblock partner"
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
  ✅ Unblock Partner
</button>

  {!partner.isClient && (
    <button
  onClick={handleMakeClient}
  disabled={makingClient}
  style={{
    background:
      "linear-gradient(135deg,#10b981,#059669)",
    color: "#fff",
    border: "none",
    padding: "14px 32px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "600"
  }}
>
  {makingClient
    ? "Processing..."
    : "🔄 Grant Switch Permission"}
</button>
  )}

  <button
    onClick={() =>
      navigate("/partners")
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
    ← Back to Partners
  </button>
</div>
  </div>
);
}

export default PartnerDetails;