// services/jobService.js
import axios from "axios";

const API_BASE_URL = "http://localhost:8080/jobs";

// LIST ALL JOBS - GET /jobs
export const getAllJobs = async () => {
    return await axios.get(API_BASE_URL);
};

// GET JOB DETAILS - GET /jobs/{id}
export const getJobById = async (id) => {
    return await axios.get(`${API_BASE_URL}/${id}`);
};

// CREATE JOB - POST /jobs/{clientId}/{userId}
export const createJob = async (clientId, userId, jobData) => {
    return await axios.post(`${API_BASE_URL}/${clientId}/${userId}`, jobData);
};

// UPDATE JOB - PUT /jobs/{id}
export const updateJob = async (id, jobData) => {
    return await axios.put(`${API_BASE_URL}/${id}`, jobData);
};

// CLOSE JOB - POST /jobs/{id}/close
export const closeJob = async (id) => {
    return await axios.post(`${API_BASE_URL}/${id}/close`);
};

// ASSIGN JOB TO PARTNER - POST /jobs/{jobId}/assign/{partnerId}
export const assignJobToPartner = async (jobId, partnerId) => {
    return await axios.post(`${API_BASE_URL}/${jobId}/assign/${partnerId}`);
};

// GET PARTNER ASSIGNED JOBS - GET /jobs/partner/{partnerId}
export const getPartnerJobs = async (partnerId) => {
    return await axios.get(`${API_BASE_URL}/partner/${partnerId}`);
};

// GET CLIENT OWN JOBS - GET /jobs/client/{clientId}
export const getClientJobs = async (clientId) => {
    return await axios.get(`${API_BASE_URL}/client/${clientId}`);
};

// GET JOB APPLICATIONS - GET /jobs/{id}/applications
export const getJobApplications = async (id) => {
    return await axios.get(`${API_BASE_URL}/${id}/applications`);
};