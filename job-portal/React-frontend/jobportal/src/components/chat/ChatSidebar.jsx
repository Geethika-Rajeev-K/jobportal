import {
  useEffect,
  useState
} from "react";

import {
  getAllPartners
} from "../../services/partnerService";

function ChatSidebar({

  selectedPartner,
  setSelectedPartner

}) {

  const [partners,
    setPartners] =
    useState([]);

  const [search,
    setSearch] =
    useState("");

  const role =
    localStorage.getItem(
      "role"
    );

  useEffect(() => {

    if (
      role === "ADMIN"
    ) {

      loadPartners();
    }

  }, []);

  const loadPartners =
    async () => {

      try {

        const res =
          await getAllPartners();

        setPartners(
          res.data
        );

      } catch (err) {

        console.log(err);
      }
    };

  // PARTNER VIEW

  if (
    role === "PARTNER"
  ) {

    return (

      <div
        style={{
          width: "320px",
          borderRight:
            "1px solid #ddd",
          background:
            "#fff",
          display: "flex",
          flexDirection:
            "column"
        }}
      >

        <div
          style={{
            background: "#2563EB",
            color:
              "#fff",
            padding:
              "20px",
            fontSize:
              "22px",
            fontWeight:
              "bold"
          }}
        >
          Chats
        </div>

        <div
          style={{
            padding:
              "15px",
            display:
              "flex",
            alignItems:
              "center",
            gap:
              "12px",
            borderBottom:
              "1px solid #eee"
          }}
        >

          <div
            style={{
              width: "50px",
              height: "50px",
              borderRadius:
                "50%",
              background: "#2563EB",
              color:
                "#fff",
              display:
                "flex",
              justifyContent:
                "center",
              alignItems:
                "center",
              fontWeight:
                "bold",
              fontSize:
                "18px"
            }}
          >
            A
          </div>

          <div>

            <div
              style={{
                fontWeight:
                  "bold",
                fontSize:
                  "16px"
              }}
            >
              Admin
            </div>

            <div
              style={{
                fontSize:
                  "12px",
                color:
                  "#666"
              }}
            >
              Chat with Admin
            </div>

          </div>

        </div>

      </div>

    );
  }

  // ADMIN VIEW

  return (

    <div
      style={{
        width: "320px",
        borderRight:
          "1px solid #ddd",
        background:
          "#fff",
        display:
          "flex",
        flexDirection:
          "column"
      }}
    >

      {/* Header */}

      <div
        style={{
         background: "#2563EB",
          color:
            "#fff",
          padding:
            "20px",
          fontSize:
            "22px",
          fontWeight:
            "bold"
        }}
      >
        Chats
      </div>

      {/* Search */}

      <div
        style={{
          padding:
            "10px",
          background:
            "#f0f2f5"
        }}
      >

        <input
          type="text"
          placeholder="Search partner..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "12px",
            borderRadius:
              "8px",
            border:
              "1px solid #ddd",
            outline:
              "none"
          }}
        />

      </div>

      {/* Partner List */}

      <div
        style={{
          flex: 1,
          overflowY:
            "auto"
        }}
      >

        {partners
          .filter(partner =>
            partner.name
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              )
          )
          .map(partner => (

            <div
              key={partner.id}
              onClick={() =>
                setSelectedPartner(
                  partner
                )
              }
              style={{
                display:
                  "flex",
                alignItems:
                  "center",
                gap:
                  "12px",
                padding:
                  "15px",
                cursor:
                  "pointer",
                background:
                  selectedPartner?.id ===
                  partner.id
                    ? "#e9edef"
                    : "#fff",
                borderBottom:
                  "1px solid #eee"
              }}
            >

              <div
                style={{
                  width:
                    "50px",
                  height:
                    "50px",
                  borderRadius:
                    "50%",
                  background: "#2563EB",
                  color:
                    "#fff",
                  display:
                    "flex",
                  justifyContent:
                    "center",
                  alignItems:
                    "center",
                  fontWeight:
                    "bold",
                  fontSize:
                    "18px"
                }}
              >
                {partner.name
                  ?.charAt(0)
                  ?.toUpperCase()}
              </div>

              <div
                style={{
                  flex: 1
                }}
              >

                <div
                  style={{
                    fontWeight:
                      "bold",
                    fontSize:
                      "16px"
                  }}
                >
                  {partner.name}
                </div>

                <div
                  style={{
                    fontSize:
                      "12px",
                    color:
                      "#666"
                  }}
                >
                  {partner.contactEmail}
                </div>

              </div>

            </div>

          ))}

      </div>

    </div>

  );
}

export default ChatSidebar;