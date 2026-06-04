import { useState } from "react";
import ChatSidebar from "./ChatSidebar";
import ChatWindow from "./ChatWindow";

function ChatLayout() {

  const [selectedPartner,
    setSelectedPartner] =
    useState(null);

  const [open,
    setOpen] =
    useState(false);

  return (

    <>

      {!open && (

        <button
          onClick={() =>
            setOpen(true)
          }
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "65px",
            height: "65px",
            borderRadius: "50%",
            border: "none",
            background: "#2563EB",
            color: "#fff",
            fontSize: "28px",
            cursor: "pointer",
            zIndex: 9999,
            boxShadow:
              "0 4px 15px rgba(0,0,0,.3)"
          }}
        >
          💬
        </button>

      )}

      {open && (

        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "1100px",
            height: "700px",
            background: "#fff",
            borderRadius: "15px",
            overflow: "hidden",
            boxShadow:
              "0 10px 30px rgba(0,0,0,.25)",
            display: "flex",
            zIndex: 9999
          }}
        >

          <ChatSidebar
            selectedPartner={
              selectedPartner
            }
            setSelectedPartner={
              setSelectedPartner
            }
          />

          <ChatWindow
            selectedPartner={
              selectedPartner
            }
          />

          <button
            onClick={() =>
              setOpen(false)
            }
            style={{
              position: "absolute",
              top: "15px",
              right: "20px",
              background:
                "transparent",
              border: "none",
              color: "#fff",
              fontSize: "22px",
              cursor: "pointer",
              zIndex: 10000
            }}
          >
            ✖
          </button>

        </div>

      )}

    </>

  );
}

export default ChatLayout;