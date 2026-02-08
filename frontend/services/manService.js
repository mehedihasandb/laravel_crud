import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export const getMen = () => api.get("/men");
export const getMan = (id) => api.get(`/men/${id}`);
export const createMan = (data) => api.post("/men", data);
export const updateMan = (id, data) => api.put(`/men/${id}`, data);
export const deleteMan = (id) => api.delete(`/men/${id}`);
