import api from "./api";

export const getChatHistory = (
  sender,
  receiver
) => {

  return api.get(
    "/api/chat",
    {
      params: {
        sender,
        receiver
      }
    }
  );
};