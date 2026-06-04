import api from "./api";

export const getAllClients = () => {
  return api.get("/api/clients");
};

export const getClientById = (id) => {
  return api.get(`/api/clients/${id}`);
};

export const createClient = (client) => {
  return api.post("/api/clients", client);
};

export const updateClient = (id, client) => {
  return api.put(`/api/clients/${id}`, client);
};

export const blockClient = (id) => {
  return api.delete(`/api/clients/${id}`);
};
export const unblockClient = (id) => {
  return api.post(
    `/api/clients/${id}/unblock`
  );
};