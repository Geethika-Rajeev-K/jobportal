import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getClientById,
  updateClient
} from "../../services/clientService";
import { toast } from "react-toastify";

function EditClient() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      name: "",
      contactEmail: "",
      contactPhone: "",
      status: "active"
    });

  useEffect(() => {

    loadClient();

  }, []);

  const loadClient = async () => {

    try {

      const response =
        await getClientById(id);

      setFormData({
        name:
          response.data.name || "",
        contactEmail:
          response.data.contactEmail || "",
        contactPhone:
          response.data.contactPhone || "",
        status:
          response.data.status || "active"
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

    await updateClient(
      id,
      formData
    );

    toast.success(
      "Client updated successfully"
    );

    setTimeout(() => {

      navigate(
        `/clients/${id}`
      );

    }, 1000);

  } catch (error) {

    console.error(error);

    toast.error(
      "Failed to update client"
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
        maxWidth: "700px",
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
        Edit Client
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
            Client Name
          </label>

          <input
            type="text"
            name="name"
            value={
              formData.name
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
            Email
          </label>

          <input
            type="email"
            name="contactEmail"
            value={
              formData.contactEmail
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
            Phone
          </label>

          <input
            type="text"
            name="contactPhone"
            value={
              formData.contactPhone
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
                `/clients/${id}`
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

export default EditClient;