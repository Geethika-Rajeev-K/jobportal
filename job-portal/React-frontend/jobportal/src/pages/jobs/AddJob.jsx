import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createJob } from "../../services/jobService";
import { toast } from "react-toastify";

function AddJob() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    vacancyCount: 1,
    status: "open"
  });

  const [loading, setLoading] = useState(false);
const [showModal, setShowModal] = useState(false);
const [savedJob, setSavedJob] = useState(null);
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      // CHANGE THESE IDS WITH REAL IDs FROM DATABASE
      const clientId = "27ae6187-51d3-49ee-92ad-b1a77004088b";
      const userId = "86e59857-47df-4776-a8b6-eedff97d6ddb";

      const response = await createJob(
  clientId,
  userId,
  formData
);

setSavedJob(
  response.data
);

setShowModal(true);

    } catch (error) {

      console.error(error);

      toast.error(
  "Failed to create job"
);

    } finally {

      setLoading(false);
    }
  };

  return (

    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        background: "#ffffff",
        padding: "32px",
        borderRadius: "24px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)"
      }}
    >

      <h1
        style={{
          fontSize: "32px",
          fontWeight: "700",
          marginBottom: "8px",
          color: "#0f172a"
        }}
      >
        Add Job
      </h1>

      <p
        style={{
          color: "#64748b",
          marginBottom: "28px"
        }}
      >
        Create a new job posting
      </p>

      <form onSubmit={handleSubmit}>

        {/* TITLE */}
        <div style={{ marginBottom: "20px" }}>
          <input
            type="text"
            name="title"
            placeholder="Job Title"
            value={formData.title}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "14px 16px",
              borderRadius: "12px",
              border: "1px solid #dbe2ea",
              fontSize: "15px"
            }}
          />
        </div>

        {/* DESCRIPTION */}
        <div style={{ marginBottom: "20px" }}>
          <textarea
            name="description"
            placeholder="Job Description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            required
            style={{
              width: "100%",
              padding: "14px 16px",
              borderRadius: "12px",
              border: "1px solid #dbe2ea",
              fontSize: "15px",
              resize: "vertical"
            }}
          />
        </div>

        {/* VACANCY COUNT */}
        <div style={{ marginBottom: "20px" }}>
          <input
            type="number"
            name="vacancyCount"
            placeholder="Vacancy Count"
            value={formData.vacancyCount}
            onChange={handleChange}
            min="1"
            required
            style={{
              width: "100%",
              padding: "14px 16px",
              borderRadius: "12px",
              border: "1px solid #dbe2ea",
              fontSize: "15px"
            }}
          />
        </div>

        {/* STATUS */}
        <div style={{ marginBottom: "28px" }}>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "14px 16px",
              borderRadius: "12px",
              border: "1px solid #dbe2ea",
              fontSize: "15px",
              background: "#fff"
            }}
          >
            <option value="open">Open</option>
            <option value="closed">Closed</option>
            <option value="paused">Paused</option>
          </select>
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            background: "#2563eb",
            color: "#ffffff",
            border: "none",
            padding: "14px",
            borderRadius: "12px",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer"
          }}
        >
          {loading ? "Saving..." : "Save Job"}
        </button>

      </form>
      {showModal && (
  <div
    style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.45)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999
    }}
  >
    <div
      style={{
        width: "450px",
        background: "#fff",
        borderRadius: "20px",
        padding: "30px",
        textAlign: "center",
        boxShadow:
          "0 20px 40px rgba(0,0,0,0.15)"
      }}
    >
      <div
        style={{
          fontSize: "50px",
          marginBottom: "10px"
        }}
      >
      
      </div>

      <h2>
        Job Added Successfully
      </h2>

      <p>
        <strong>
          {savedJob?.title}
        </strong>{" "}
        has been added successfully.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          marginTop: "20px"
        }}
      >
        <button
          onClick={() =>
            navigate(
              `/jobs/edit/${savedJob?.id}`
            )
          }
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            padding: "10px 16px",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Edit Job
        </button>

        <button
          onClick={() => {

            setShowModal(false);

            navigate("/jobs");

          }}
          style={{
            background: "#16a34a",
            color: "#fff",
            border: "none",
            padding: "10px 16px",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          View Jobs
        </button>
      </div>

    </div>
  </div>
)}

    </div>
  );
}

export default AddJob;