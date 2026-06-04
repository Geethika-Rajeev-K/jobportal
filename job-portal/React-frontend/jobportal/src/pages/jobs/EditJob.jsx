import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getJobById,
  updateJob
} from "../../services/jobService";
import { toast } from "react-toastify";

function EditJob() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
      vacancyCount: 1,
      status: "open"
    });

  useEffect(() => {

    loadJob();

  }, []);

  const loadJob = async () => {

    try {

      const response =
        await getJobById(id);

      setFormData({
        title:
          response.data.title || "",
        description:
          response.data.description || "",
        vacancyCount:
          response.data.vacancyCount || 1,
        status:
          response.data.status || "open"
      });

    } catch (error) {

      console.error(error);
    }
  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });
  };

 const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    await updateJob(
      id,
      formData
    );

    toast.success(
      "Job updated successfully"
    );

    setTimeout(() => {

      navigate(
        `/jobs/${id}`
      );

    }, 1000);

  } catch (error) {

    console.error(error);

    toast.error(
      "Failed to update job"
    );

  }

};
  const inputStyle = {
    width: "100%",
    padding: "14px",
    border:
      "1px solid #dbe2ea",
    borderRadius: "12px",
    fontSize: "14px"
  };

  return (

    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        background: "#fff",
        borderRadius: "24px",
        padding: "40px"
      }}
    >

      <h1
        style={{
          marginBottom: "30px"
        }}
      >
        Edit Job
      </h1>

      <form
        onSubmit={
          handleSubmit
        }
      >

        <div
          style={{
            marginBottom: "20px"
          }}
        >
          <label>
            Job Title
          </label>

          <input
            type="text"
            name="title"
            value={
              formData.title
            }
            onChange={
              handleChange
            }
            style={inputStyle}
          />
        </div>

        <div
          style={{
            marginBottom: "20px"
          }}
        >
          <label>
            Description
          </label>

          <textarea
            name="description"
            value={
              formData.description
            }
            onChange={
              handleChange
            }
            rows="6"
            style={inputStyle}
          />
        </div>

        <div
          style={{
            marginBottom: "20px"
          }}
        >
          <label>
            Vacancy Count
          </label>

          <input
            type="number"
            name="vacancyCount"
            value={
              formData.vacancyCount
            }
            onChange={
              handleChange
            }
            style={inputStyle}
          />
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px"
          }}
        >

          <button
            type="submit"
            style={{
              background:
                "#2563eb",
              color: "#fff",
              border: "none",
              padding:
                "12px 28px",
              borderRadius:
                "12px",
              cursor:
                "pointer"
            }}
          >
            Save Changes
          </button>

          <button
            type="button"
            onClick={() =>
              navigate(
                `/jobs/${id}`
              )
            }
            style={{
              background:
                "#e5e7eb",
              border: "none",
              padding:
                "12px 28px",
              borderRadius:
                "12px",
              cursor:
                "pointer"
            }}
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
}

export default EditJob;