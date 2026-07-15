import api from "./api";

export const addCompany = async (companyData) => {
  const response = await api.post("/companies", companyData);
  return response.data;
};

export const getCompanies = async () => {
  const response = await api.get("/companies");
  return response.data;
};