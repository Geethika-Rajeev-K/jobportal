import {
  useState,
  useEffect,
  useRef
} from "react";

import SockJS from "sockjs-client";

import {
  Client
} from "@stomp/stompjs";

import {
  getChatHistory
} from "../../services/chatService";

function ChatWindow({
  selectedPartner
}) {

  const [messages,
    setMessages] =
    useState([]);

  const [message,
    setMessage] =
    useState("");

  const clientRef =
    useRef(null);

  const bottomRef =
    useRef(null);

  const currentEmail =
    localStorage.getItem(
      "email"
    );

  const currentName =
    localStorage.getItem(
      "fullName"
    );

  const role =
    localStorage.getItem(
      "role"
    );

  // Partner always chats with Admin
  const partnerEmail =
    role === "PARTNER"
      ? "admin1@gmail.com"
      : selectedPartner
          ?.contactEmail;

  // Load old messages
  useEffect(() => {

    if (
      !partnerEmail
    ) return;

    loadMessages();

  }, [partnerEmail]);

  const loadMessages =
    async () => {

      try {

        const res =
          await getChatHistory(
            currentEmail,
            partnerEmail
          );

        setMessages(
          res.data
        );

      } catch (err) {

        console.log(err);
      }
    };

  // Websocket
  useEffect(() => {

    const socket =
      new SockJS(
        "http://localhost:8080/chat"
      );

    const stompClient =
      new Client({

        webSocketFactory:
          () => socket,

        reconnectDelay:
          5000,

        onConnect: () => {

          console.log(
            "Connected"
          );

          stompClient.subscribe(

            `/topic/chat/${currentEmail}`,

            msg => {

              const received =
                JSON.parse(
                  msg.body
                );

              setMessages(
                prev => [
                  ...prev,
                  received
                ]
              );
            }
          );
        }
      });

    clientRef.current =
      stompClient;

    stompClient.activate();

    return () => {

      stompClient.deactivate();
    };

  }, []);

  // Auto scroll
  useEffect(() => {

    bottomRef.current
      ?.scrollIntoView({
        behavior:
          "smooth"
      });

  }, [messages]);

  const sendMessage =
    () => {

      if (
        !message.trim()
      ) return;

      if (
        !partnerEmail
      ) return;

      const payload = {

        senderEmail:
          currentEmail,

        receiverEmail:
          partnerEmail,

        senderName:
          currentName,

        message
      };

      clientRef.current.publish({

        destination:
          "/app/send",

        body:
          JSON.stringify(
            payload
          )
      });

      setMessage("");
    };

  if (
    !selectedPartner &&
    role === "ADMIN"
  ) {

    return (

      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent:
            "center",
          alignItems:
            "center",
          color: "#666"
        }}
      >
        Select a Partner
      </div>
    );
  }

  return (

    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection:
          "column",
        background:
  "#F8FAFC"
      }}
    >

      {/* Header */}

      <div
        style={{
          height: "70px",
          background: "#2563EB",
          color:
            "white",
          display:
            "flex",
          alignItems:
            "center",
          padding:
            "0 20px",
          fontWeight:
            "bold",
          fontSize:
            "18px"
        }}
      >

        {role === "PARTNER"
          ? "Admin"
          : selectedPartner
              ?.name}

      </div>

      {/* Messages */}

      <div
        style={{
          flex: 1,
          overflowY:
            "auto",
          padding:
            "20px"
        }}
      >

        {messages.map(
          (
            msg,
            index
          ) => {

            const isMine =
              msg.senderEmail ===
              currentEmail;

            return (

              <div
                key={index}
                style={{
                  display:
                    "flex",
                  justifyContent:
                    isMine
                      ? "flex-end"
                      : "flex-start",
                  marginBottom:
                    "10px"
                }}
              >

                <div
                 style={{
  maxWidth: "60%",
  padding: "10px 14px",
  borderRadius: "12px",
  background:
    isMine
      ? "#E8F0FE"
      : "#ffffff",
  border:
    isMine
      ? "1px solid #BFDBFE"
      : "1px solid #E5E7EB",
  boxShadow:
    "0 1px 3px rgba(0,0,0,.08)"
}}
                >

                  {!isMine && (

                    <div
                      style={{
                        fontSize:
                          "12px",
                        fontWeight:
                          "bold",
                        marginBottom:
                          "4px"
                      }}
                    >
                      {
                        msg.senderName
                      }
                    </div>

                  )}

                  {msg.message}

                </div>

              </div>
            );
          }
        )}

        <div
          ref={bottomRef}
        />

      </div>

      {/* Input */}

      <div
        style={{
          height: "70px",
          background:
            "#f0f2f5",
          display:
            "flex",
          alignItems:
            "center",
          padding:
            "10px"
        }}
      >

        <input
          value={message}
          onChange={
            e =>
              setMessage(
                e.target.value
              )
          }
          placeholder="Type message..."
          style={{
            flex: 1,
            padding:
              "12px",
            border:
              "none",
            borderRadius:
              "25px",
            outline:
              "none"
          }}
        />

        <button
          onClick={
            sendMessage
          }
          style={{
            marginLeft:
              "10px",
            background: "#2563EB",
            color:
              "white",
            border:
              "none",
            padding:
              "12px 20px",
            borderRadius:
              "25px",
            cursor:
              "pointer"
          }}
        >
          Send
        </button>

      </div>

    </div>
  );
}

export default ChatWindow;