import api from "./api";

export const getAllCandidates = () => {
  return api.get("/candidates");
};

export const getCandidateById = (id) => {
  return api.get(`/candidates/${id}`);
};

