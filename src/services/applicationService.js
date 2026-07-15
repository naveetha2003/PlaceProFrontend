import api from "./api";

// Apply Job
export const applyJob = async (applicationData) => {
  const response = await api.post("/applications", applicationData);
  return response.data;
};

// Get All Applications
export const getApplications = async () => {
  const response = await api.get("/applications");
  return response.data;
};

// Update Status
export const updateStatus = async (id, status) => {
  const response = await api.put(`/applications/${id}`, { status });
  return response.data;
};