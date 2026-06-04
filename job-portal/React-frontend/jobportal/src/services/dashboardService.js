import api from "./api";

export const getClients = () => api.get("/clients");

export const getPartners = () => api.get("/partners");

export const getJobs = () => api.get("/jobs");

export const getCandidates = () => api.get("/candidates");

export const getApplications = () => api.get("/applications");