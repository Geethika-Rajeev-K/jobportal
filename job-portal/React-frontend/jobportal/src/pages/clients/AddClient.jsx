import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createClient } from "../../services/clientService";
import { toast } from "react-toastify";

function AddClient() {

  const navigate = useNavigate();

  const [client, setClient] = useState({
    name: "",
    contactEmail: "",
    contactPhone: "",
    status: "active"
  });

  const [showModal, setShowModal] = useState(false);
  const [savedClient, setSavedClient] = useState(null);

  const handleChange = (e) => {

    setClient({
      ...client,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await createClient(client);

      setSavedClient(response.data);

      setShowModal(true);

    } catch (error) {

      console.error(error);

      toast.error(
        "Failed to create client"
      );

    }

  };

  return (
    <>
  <div
  style={{
    padding: "30px",
  }}
>
  <div
    style={{
      maxWidth: "700px",
      background: "#fff",
      borderRadius: "20px",
      padding: "35px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
    }}
  >

    <h1
      style={{
        fontSize: "32px",
        fontWeight: "700",
        marginBottom: "8px"
      }}
    >
      Add Client
    </h1>

    <p
      style={{
        color: "#64748b",
        marginBottom: "30px"
      }}
    >
      Create a new client account
    </p>

    <form onSubmit={handleSubmit}>

      <div style={{ marginBottom: "20px" }}>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "600"
          }}
        >
          Client Name
        </label>

        <input
          type="text"
          name="name"
          value={client.name}
          onChange={handleChange}
          placeholder="Enter client name"
          required
          style={{
            width: "100%",
            padding: "14px",
            border: "1px solid #dbe2ea",
            borderRadius: "12px",
            fontSize: "15px"
          }}
        />
      </div>

      <div style={{ marginBottom: "20px" }}>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "600"
          }}
        >
          Email Address
        </label>

        <input
          type="email"
          name="contactEmail"
          value={client.contactEmail}
          onChange={handleChange}
          placeholder="Enter email address"
          style={{
            width: "100%",
            padding: "14px",
            border: "1px solid #dbe2ea",
            borderRadius: "12px",
            fontSize: "15px"
          }}
        />
      </div>

      <div style={{ marginBottom: "20px" }}>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "600"
          }}
        >
          Phone Number
        </label>

        <input
          type="text"
          name="contactPhone"
          value={client.contactPhone}
          onChange={handleChange}
          placeholder="Enter phone number"
          style={{
            width: "100%",
            padding: "14px",
            border: "1px solid #dbe2ea",
            borderRadius: "12px",
            fontSize: "15px"
          }}
        />
      </div>

      <div style={{ marginBottom: "30px" }}>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "600"
          }}
        >
          Status
        </label>

        <select
          name="status"
          value={client.status}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "14px",
            border: "1px solid #dbe2ea",
            borderRadius: "12px",
            fontSize: "15px"
          }}
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="blocked">Blocked</option>
        </select>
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
            background: "#2563eb",
            color: "#fff",
            border: "none",
            padding: "12px 24px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "600"
          }}
        >
          Save Client
        </button>

        <button
          type="button"
          onClick={() => navigate("/clients")}
          style={{
            background: "#e2e8f0",
            border: "none",
            padding: "12px 24px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "600"
          }}
        >
          Cancel
        </button>
      </div>

    </form>

  </div>
</div>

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
              boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
            }}
          >
            <div
              style={{
                fontSize: "50px",
                marginBottom: "10px"
              }}
            >
              
            </div>

            <h2
              style={{
                marginBottom: "10px"
              }}
            >
              Client Added Successfully
            </h2>

            <p
              style={{
                marginBottom: "20px"
              }}
            >
              <strong>
                {savedClient?.name}
              </strong>{" "}
              has been added successfully.
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "12px"
              }}
            >
              <button
                onClick={() =>
                  navigate(
                    `/clients/edit/${savedClient?.id}`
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
                Edit Client
              </button>

              <button
                onClick={() => {

                  setShowModal(false);

                  navigate("/clients");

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
                View Clients
              </button>

            </div>

          </div>

        </div>
      )}

    </>
  );
}

export default AddClient;