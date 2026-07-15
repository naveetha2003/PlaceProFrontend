import api from "./api";

// Get All Jobs
export const getJobs = async () => {
  const response = await api.get("/jobs");
  return response.data;
};

// Add New Job
export const addJob = async (jobData) => {
  const response = await api.post("/jobs", jobData);
  return response.data;
};