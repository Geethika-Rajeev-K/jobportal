import { useEffect, useState } from "react";
import { getAllClients } from "../../services/clientService";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function ClientList() {

  const [clients, setClients] = useState([]);

  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {

    setLoading(true);

    try {

      const response = await getAllClients();

      setClients(response.data);

      toast.success("Clients loaded successfully");

    } catch (error) {

      console.error(error);

      toast.error("Failed to load clients");

    } finally {

      setLoading(false);
    }
  };

  const filteredClients = clients.filter(client =>
    client.name?.toLowerCase().includes(
      searchTerm.toLowerCase()
    )
  );

  const isActive = (status) => {
    return status?.toUpperCase() === "ACTIVE";
  };

  return (

    <div
  style={{
    width: "100%"
  }}
>

      {/* Card */}
      <div style={{
        background: '#ffffff',
        borderRadius: '20px',
        boxShadow:
          '0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03)',
        overflow: 'hidden',
        border: '1px solid #f0f2f5'
      }}>

        {/* Header */}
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
              margin: '0 0 6px 0',
              letterSpacing: '-0.3px'
            }}>
              Clients
            </h1>

            <p style={{
              fontSize: '14px',
              color: '#6b7280',
              margin: 0
            }}>
              Manage all client accounts
            </p>

          </div>

          <button
            onClick={() => {

              toast.info("Opening Add Client Page");

              navigate("/clients/add");
            }}
            style={{
              background:
                'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
              color: 'white',
              border: 'none',
              padding: '10px 24px',
              borderRadius: '40px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
            onMouseEnter={(e) => {
              e.target.style.background =
                'linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 100%)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background =
                'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)';
            }}
          >
            <span style={{ fontSize: '16px' }}>
              +
            </span>

            Add Client

          </button>

        </div>

        {/* Search */}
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
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              style={{
                width: '100%',
                padding: '10px 16px 10px 42px',
                border: '1px solid #e5e7eb',
                borderRadius: '40px',
                fontSize: '14px',
                color: '#1a1f36',
                background: '#ffffff',
                outline: 'none',
                transition: 'all 0.2s ease'
              }}
            />

          </div>

          <div style={{
            fontSize: '13px',
            color: '#6b7280',
            background: '#f3f4f6',
            padding: '6px 16px',
            borderRadius: '30px',
            fontWeight: '500'
          }}>
            Total • {filteredClients.length}
          </div>

        </div>

       {/* Client Cards */}

<div
  style={{
    padding: "24px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
    gap: "20px",
    background: "#fafcff"
  }}
>
  {loading ? (
    <div>Loading clients...</div>
  ) : filteredClients.length === 0 ? (
    <div>No clients found</div>
  ) : (
    filteredClients.map((client) => (
      <div
        key={client.id}
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "24px",
          padding: "24px",
          transition: "0.3s",
          cursor: "pointer",
          boxShadow: "0 4px 20px rgba(0,0,0,0.04)"
        }}
      >
        {/* Name */}
        <h2
          style={{
            fontSize: "26px",
            fontWeight: "700",
            color: "#111827",
            marginBottom: "10px"
          }}
        >
          {client.name}
        </h2>

        {/* Email */}
        <p
          style={{
            color: "#4b5563",
            fontSize: "15px",
            marginBottom: "10px"
          }}
        >
          📧 {client.contactEmail || "No Email"}
        </p>

        {/* Phone */}
        <p
          style={{
            color: "#4b5563",
            fontSize: "15px",
            marginBottom: "20px"
          }}
        >
          📞 {client.contactPhone || "No Phone"}
        </p>

        {/* Status */}
        <span
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: "999px",
            fontWeight: "600",
            fontSize: "13px",
            background:
              client.status?.toUpperCase() === "ACTIVE"
                ? "#dcfce7"
                : "#fee2e2",
            color:
              client.status?.toUpperCase() === "ACTIVE"
                ? "#166534"
                : "#991b1b"
          }}
        >
          {client.status}
        </span>

        {/* Footer */}
        <div
          style={{
            marginTop: "24px",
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
            Client Account
          </span>

          <Link
            to={`/clients/${client.id}`}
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

        {/* Footer */}
        <div style={{
          padding: '14px 28px',
          borderTop: '1px solid #f0f2f5',
          background: '#fafcff',
          fontSize: '12px',
          color: '#6b7280',
          textAlign: 'right'
        }}>
          Showing {filteredClients.length} of {clients.length} clients
        </div>

      </div>

    </div>
  );
}

export default ClientList;