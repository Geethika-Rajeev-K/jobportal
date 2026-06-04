import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllPartners } from "../../services/partnerService";
import { toast } from "react-toastify";



function PartnerList() {

  const [partners, setPartners] = useState([]);

  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [isChatOpen, setIsChatOpen] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    loadPartners();
  }, []);

  const loadPartners = async () => {

    setLoading(true);

    try {

      const response = await getAllPartners();

      setPartners(response.data);

      toast.success("Partners loaded successfully");

    } catch (error) {

      console.error(error);

      toast.error("Failed to load partners");

    } finally {

      setLoading(false);
    }
  };

  const filteredPartners = partners.filter(partner =>
    partner.name?.toLowerCase().includes(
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
              Partners
            </h1>

            <p style={{
              fontSize: '14px',
              color: '#6b7280',
              margin: 0
            }}>
              Manage all partner companies
            </p>

          </div>

          <button
            onClick={() => {

              toast.info("Opening Add Partner Page");

              navigate("/partners/add");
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

            Add Partner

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
                outline: 'none'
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
            Total • {filteredPartners.length}
          </div>

        </div>

        {/* Partner Cards */}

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
    <div>Loading partners...</div>
  ) : filteredPartners.length === 0 ? (
    <div>No partners found</div>
  ) : (
    filteredPartners.map((partner) => (
      <div
        key={partner.id}
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "24px",
          padding: "24px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
          transition: "0.3s"
        }}
      >
        <h2
          style={{
            fontSize: "26px",
            fontWeight: "700",
            color: "#111827",
            marginBottom: "10px"
          }}
        >
          {partner.name}
        </h2>

        <p
          style={{
            color: "#4b5563",
            fontSize: "15px",
            marginBottom: "10px"
          }}
        >
          📧 {partner.contactEmail || "No Email"}
        </p>

        <p
          style={{
            color: "#4b5563",
            fontSize: "15px",
            marginBottom: "20px"
          }}
        >
          📞 {partner.contactPhone || "No Phone"}
        </p>

        <span
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: "999px",
            fontWeight: "600",
            fontSize: "13px",
            background:
              partner.status?.toUpperCase() === "ACTIVE"
                ? "#dcfce7"
                : "#fee2e2",
            color:
              partner.status?.toUpperCase() === "ACTIVE"
                ? "#166534"
                : "#991b1b"
          }}
        >
          {partner.status}
        </span>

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
            Partner Account
          </span>

          <Link
            to={`/partners/${partner.id}`}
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
          Showing {filteredPartners.length} of {partners.length} partners
        </div>

      </div>

    </div>
  );
}

export default PartnerList;