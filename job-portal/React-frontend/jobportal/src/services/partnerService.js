import api from "./api";

export const getAllPartners = () => {
  return api.get("/api/partners");
};

export const getPartnerById = (id) => {
  return api.get(`/api/partners/${id}`);
};

export const createPartner = (partner) => {
  return api.post("/api/partners", partner);
};

export const updatePartner = (id, partner) => {
  return api.put(`/api/partners/${id}`, partner);
};

export const blockPartner = (id) => {
  return api.post(`/api/partners/${id}/block`);
};

export const convertPartnerToClient = (id) => {
  return api.post(`/api/partners/${id}/convert-client`);
};

export const unblockPartner = (id) => {
  return api.post(
    `/api/partners/${id}/unblock`
  );
};