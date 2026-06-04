import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddApplication() {

  const navigate = useNavigate();

  const [partners, setPartners] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);

  const [partnerId, setPartnerId] = useState("");
  const [candidateId, setCandidateId] = useState("");
  const [jobId, setJobId] = useState("");
  const [status, setStatus] = useState("SUBMITTED");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {

    loadPartners();
    loadJobs();

  }, []);

  useEffect(() => {

  const role =
    localStorage.getItem("role");

  const partnerId =
    localStorage.getItem("partnerId");

  if (
    role === "PARTNER" &&
    partnerId
  ) {

    setPartnerId(partnerId);

    axios
      .get(
        `http://localhost:8080/candidates/partner/${partnerId}`
      )
      .then((response) => {

        setCandidates(
          response.data
        );

      })
      .catch(console.error);
  }

}, []);

  const loadPartners = async () => {

    try {

      const token =
        localStorage.getItem("token");

      const response =
        await axios.get(
          "http://localhost:8080/api/partners",
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );

      setPartners(response.data);

    } catch (error) {

      console.error(error);
    }
  };

  const loadJobs = async () => {

    try {

      const response =
        await axios.get(
          "http://localhost:8080/jobs"
        );

      setJobs(response.data);

    } catch (error) {

      console.error(error);
    }
  };

  const handlePartnerChange =
    async (e) => {

      const selectedPartner =
        e.target.value;

      setPartnerId(
        selectedPartner
      );

      setCandidateId("");

      try {

        const response =
          await axios.get(
            `http://localhost:8080/candidates/partner/${selectedPartner}`
          );

        setCandidates(
          response.data
        );

      } catch (error) {

        console.error(error);

        setCandidates([]);
      }
    };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      setLoading(true);

      setMessage("");
      

      try {
        

        const response =
          await axios.post(
            
            "http://localhost:8080/applications/create",
            {
              candidateId,
              jobId
            }
          );

        if (
          status !== "SUBMITTED"
        ) {

          await axios.put(
            `http://localhost:8080/applications/${response.data.id}`,
            {
              status
            }
          );
        }

        setMessage(
          "✓ Application created successfully"
        );

        setTimeout(() => {

          navigate(
            "/applications"
          );

        }, 1500);

      } catch (error) {

        console.error(error);

        setMessage(
          "✗ Failed to create application"
        );

      } finally {

        setLoading(false);
      }
    };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #dbe2ea",
    borderRadius: "12px",
    fontSize: "14px",
    background: "#fff"
  };
  const role = localStorage.getItem("role");
  

  return (

    <div
      style={{
        maxWidth: "850px",
        margin: "0 auto"
      }}
    >

      <div
        style={{
          background: "#fff",
          borderRadius: "24px",
          overflow: "hidden",
          boxShadow:
            "0 1px 3px rgba(0,0,0,0.05)"
        }}
      >

        {/* HEADER */}

        <div
          style={{
            padding: "24px 28px",
            borderBottom:
              "1px solid #eef2f6"
          }}
        >

          <h1
            style={{
              margin: 0,
              fontSize: "24px",
              fontWeight: "700"
            }}
          >
            Add Application
          </h1>

          <p
            style={{
              marginTop: "6px",
              color: "#64748b"
            }}
          >
            Apply Candidate To Job
          </p>

        </div>

        {message && (

          <div
            style={{
              margin: "20px",
              padding: "12px",
              borderRadius: "12px",
              background:
                message.includes("✓")
                  ? "#dcfce7"
                  : "#fee2e2"
            }}
          >
            {message}
          </div>

        )}

        <form
          onSubmit={
            handleSubmit
          }
        >

          <div
            style={{
              padding: "24px",
              display: "grid",
              gap: "16px"
            }}
          >

           {/* PARTNER */}

{role !== "PARTNER" && (

  <select
    value={partnerId}
    onChange={handlePartnerChange}
    style={inputStyle}
    required
  >
    <option value="">
      Select Partner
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

)}

{/* CANDIDATE */}

<select
  value={candidateId}
  onChange={(e) =>
    setCandidateId(e.target.value)
  }
  style={inputStyle}
  required
>
  <option value="">
    Select Candidate
  </option>

  {candidates.map((candidate) => (
    <option
      key={candidate.id}
      value={candidate.id}
    >
      {candidate.fullName}
    </option>
  ))}
</select>
            {/* JOB */}

            <select
              value={jobId}
              onChange={(e) =>
                setJobId(
                  e.target.value
                )
              }
              style={inputStyle}
              required
            >

              <option value="">
                Select Job
              </option>

              {jobs.map(
                (job) => (

                  <option
                    key={job.id}
                    value={job.id}
                  >
                    {job.title}
                  </option>

                )
              )}

            </select>

            {/* STATUS */}

            <select
              value={status}
              onChange={(e) =>
                setStatus(
                  e.target.value
                )
              }
              style={inputStyle}
            >

              <option value="SUBMITTED">
                SUBMITTED
              </option>

              <option value="SHORTLISTED">
                SHORTLISTED
              </option>

              <option value="INTERVIEW">
                INTERVIEW
              </option>

              <option value="SELECTED">
                SELECTED
              </option>

              <option value="REJECTED">
                REJECTED
              </option>

            </select>

          </div>

          <div
            style={{
              padding: "24px",
              borderTop:
                "1px solid #eef2f6",
              display: "flex",
              gap: "12px"
            }}
          >

            <button
              type="submit"
              disabled={loading}
              style={{
                background:
                  "#2563eb",
                color: "#fff",
                border: "none",
                padding:
                  "12px 28px",
                borderRadius:
                  "999px",
                cursor:
                  "pointer"
              }}
            >
              {loading
                ? "Saving..."
                : "Save Application"}
            </button>

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/applications"
                )
              }
              style={{
                background:
                  "#e2e8f0",
                border: "none",
                padding:
                  "12px 28px",
                borderRadius:
                  "999px",
                cursor:
                  "pointer"
              }}
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddApplication;