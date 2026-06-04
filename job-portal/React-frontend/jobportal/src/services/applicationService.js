// src/services/applicationService.js
import api from "./api";

export const getAllApplications = () => {
  return api.get("/applications");
};

export const getApplicationById = (id) => {
  return api.get(`/applications/${id}`);
};

export const createApplication = (applicationData) => {
  return api.post("/applications/create", applicationData);
};

export const updateApplication = (id, applicationData) => {
  return api.put(`/applications/${id}`, applicationData);
};

export const deleteApplication = (id) => {
  return api.delete(`/applications/${id}`);
};