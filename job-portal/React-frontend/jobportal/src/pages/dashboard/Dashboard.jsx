import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllClients } from "../../services/clientService";
import { getAllPartners } from "../../services/partnerService";
import { getAllJobs } from "../../services/jobService";
import { getAllCandidates } from "../../services/candidateService";
import { getAllApplications } from "../../services/applicationService";

function Dashboard() {
  const [stats, setStats] = useState({
    clients: 0,
    partners: 0,
    jobs: 0,
    candidates: 0,
    applications: 0
  });
  const [recentClients, setRecentClients] = useState([]);
  const [recentPartners, setRecentPartners] = useState([]);
  const [recentJobs, setRecentJobs] = useState([]);
  const [recentCandidates, setRecentCandidates] = useState([]);
  const [recentApplications, setRecentApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [clients, partners, jobs, candidates, applications] = await Promise.all([
        getAllClients(),
        getAllPartners(),
        getAllJobs(),
        getAllCandidates(),
        getAllApplications()
      ]);

      setStats({
        clients: clients.data.length,
        partners: partners.data.length,
        jobs: jobs.data.length,
        candidates: candidates.data.length,
        applications: applications.data.length
      });

      setRecentClients(clients.data.slice(0, 5));
      setRecentPartners(partners.data.slice(0, 5));
      setRecentJobs(jobs.data.slice(0, 5));
      setRecentCandidates(candidates.data.slice(0, 5));
      setRecentApplications(applications.data.slice(0, 5));
    } catch (error) {
      console.error("Dashboard error:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeStyle = (status) => {
    const isActive = status?.toUpperCase() === "ACTIVE" || status?.toUpperCase() === "OPEN";
    const isInactive = status?.toUpperCase() === "INACTIVE" || status?.toUpperCase() === "CLOSED";
    const isPending = status?.toUpperCase() === "PENDING";
    const isApproved = status?.toUpperCase() === "APPROVED";
    const isRejected = status?.toUpperCase() === "REJECTED";
    
    if (isActive) {
      return { background: '#dcfce7', color: '#166534' };
    } else if (isInactive) {
      return { background: '#fee2e2', color: '#991b1b' };
    } else if (isPending) {
      return { background: '#fef3c7', color: '#92400e' };
    } else if (isApproved) {
      return { background: '#dcfce7', color: '#166534' };
    } else if (isRejected) {
      return { background: '#fee2e2', color: '#991b1b' };
    } else {
      return { background: '#f3f4f6', color: '#6b7280' };
    }
  };

  // Updated colors for stat cards
  const statCards = [
    { title: "Total Clients", value: stats.clients, bgColor: "#eff6ff", color: "#3b82f6", link: "/clients" },
    { title: "Partners", value: stats.partners, bgColor: "#f0fdf4", color: "#22c55e", link: "/partners" },
    { title: "Active Jobs", value: stats.jobs, bgColor: "#fefce8", color: "#eab308", link: "/jobs" },
    { title: "Candidates", value: stats.candidates, bgColor: "#fef2f2", color: "#ef4444", link: "/candidates" },
    { title: "Applications", value: stats.applications, bgColor: "#f3e8ff", color: "#a855f7", link: "/applications" }
  ];

 const RecentSection = ({
  title,
  icon,
  items,
  viewAllLink,
  getDisplayName,
  getSubtitle,
  getStatus
}) => (

  <div style={{ marginBottom: "28px" }}>

    {/* Section Header */}
    {/* Welcome Header - Removed Name */}
<div style={{
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  marginBottom: '28px',
  flexWrap: 'wrap',
  gap: '16px'
}}>
      <div>
        <h2
          style={{
            fontSize: "24px",
            fontWeight: "700",
            color: "#111827",
            marginBottom: "4px"
          }}
        >
          {icon} {title}
        </h2>

        <p
          style={{
            color: "#6b7280",
            fontSize: "14px"
          }}
        >
          Recently added records
        </p>
      </div>

      <Link
        to={viewAllLink}
        style={{
          textDecoration: "none",
          color: "#1a73e8",
          fontWeight: "600"
        }}
      >
        View All →
      </Link>
    </div>

    {/* Cards */}
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
  "repeat(auto-fit,minmax(220px,1fr))",
        gap: "18px"
      }}
    >
      {items.slice(0, 3).map((item) => {

        const statusStyle =
          getStatusBadgeStyle(
            getStatus(item)
          );

        return (

          <Link
            key={item.id}
            to={`${viewAllLink}/${item.id}`}
            style={{
              textDecoration: "none",
              background: "#ffffff",
              border: "1px solid #edf0f5",
              borderRadius: "20px",
              overflow: "hidden",
              transition: "0.2s",
              boxShadow:
                "0 2px 10px rgba(0,0,0,0.04)"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-3px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translateY(0)";
            }}
          >

            {/* Top */}
            <div
  style={{
    background: "#f8fafc",
    padding: "18px"
  }}
>
  <div
    style={{
      fontSize: "14px",
      color: "#6b7280"
    }}
  >
    {getSubtitle(item)}
  </div>
</div>

            {/* Content */}
            <div
              style={{
                padding: "18px"
              }}
            >
              <h3
                style={{
                  fontSize: "22px",
                  color: "#111827",
                  marginBottom: "10px"
                }}
              >
                {getDisplayName(item)}
              </h3>

              <span
                style={{
                  background:
                    statusStyle.background,
                  color:
                    statusStyle.color,
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: "600"
                }}
              >
                {getStatus(item)}
              </span>
            </div>

          </Link>

        );
      })}
    </div>

  </div>
);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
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
        <p style={{ marginTop: '16px', color: '#6b7280' }}>Loading dashboard...</p>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      {/* MODERN HERO SECTION */}

<div
  style={{
    background: "#ffffff",
    borderRadius: "28px",
    padding: "50px",
    marginBottom: "30px",
    border: "1px solid #edf0f5"
  }}
>

  <div
    style={{
      color: "#2563eb",
      fontWeight: "600",
      fontSize: "16px",
      marginBottom: "12px"
    }}
  >
    🚀 #JobPortal
  </div>

  <h1
    style={{
      fontSize: "38px",
      fontWeight: "800",
      lineHeight: "1.1",
      color: "#111827",
      marginBottom: "18px"
    }}
  >
    Job Portal
    <br />
    Management Dashboard
  </h1>

  <p
    style={{
      fontSize: "15px",
      color: "#6b7280",
      maxWidth: "750px",
      lineHeight: "1.7"
    }}
  >
    Manage Clients, Partners, Jobs,
    Candidates and Applications
    from one powerful dashboard.
  </p>

</div>

      {/* MODERN ADMIN DASHBOARD CARDS */}

<div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: "12px",
    marginBottom: "20px"
  }}
>
  {statCards.map((stat, index) => (
    <Link
      key={index}
      to={stat.link}
      style={{
        textDecoration: "none",
        background: "#ffffff",
        border: "1px solid #edf0f5",
        borderRadius: "16px",
        padding: "16px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
        transition: "0.2s"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform =
          "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform =
          "translateY(0)";
      }}
    >
     <div
  style={{
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "12px"
  }}
>
        

        <span
          style={{
            fontSize: "10px",
            background: "#e8f0fe",
            color: "#1a73e8",
            padding: "3px 8px",
            borderRadius: "20px",
            fontWeight: "600"
          }}
        >
          LIVE
        </span>
      </div>

      <div
        style={{
          fontSize: "12px",
          color: "#6b7280",
          marginBottom: "6px"
        }}
      >
        {stat.title}
      </div>

      <div
        style={{
          fontSize: "28px",
          fontWeight: "700",
          color: "#111827"
        }}
      >
        {stat.value}
      </div>
    </Link>
  ))}
</div>

      {/* 5 Column Grid for Recent Items */}
    <div
  style={{
    display: "flex",
    flexDirection: "column",
    gap: "30px"
  }}
>
        {/* Recent Clients */}
        <RecentSection
          title="Recent Clients"
          
          items={recentClients}
          viewAllLink="/clients"
          getDisplayName={(item) => item.name}
          getSubtitle={(item) => item.email || "No email"}
          getStatus={(item) => item.status}
        />

        {/* Recent Partners */}
        <RecentSection
          title="Recent Partners"
          
          items={recentPartners}
          viewAllLink="/partners"
          getDisplayName={(item) => item.name}
          getSubtitle={(item) => item.email || "No email"}
          getStatus={(item) => item.status}
        />

        {/* Recent Jobs */}
        <RecentSection
          title="Recent Jobs"
          
          items={recentJobs}
          viewAllLink="/jobs"
          getDisplayName={(item) => item.title || item.jobTitle}
          getSubtitle={(item) => item.company || "Company"}
          getStatus={(item) => item.status}
        />

        {/* Recent Candidates */}
        <RecentSection
          title="Recent Candidates"
          
          items={recentCandidates}
          viewAllLink="/candidates"
          getDisplayName={(item) => item.fullName}
          getSubtitle={(item) => item.email || "No email"}
          getStatus={(item) => item.canonicalStatus}
        />

        {/* Recent Applications */}
        <RecentSection
          title="Recent Applications"
         
          items={recentApplications}
          viewAllLink="/applications"
          getDisplayName={(item) => item.candidate?.fullName || "Candidate"}
          getSubtitle={(item) => item.job?.title || "Position"}
          getStatus={(item) => item.status}
        />
      </div>
    </div>
  );
}

export default Dashboard;