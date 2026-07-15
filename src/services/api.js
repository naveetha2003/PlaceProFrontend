import axios from "axios";

const api = axios.create({
  baseURL: "https://placeprobackend.onrender.com",
});

export default api;