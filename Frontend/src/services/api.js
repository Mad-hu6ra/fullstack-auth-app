import axios from "axios";

// Base API configuration
const API = axios.create({
  baseURL: "http://localhost:5000/api", // ✅ Change 5000 if your backend runs on another port
});


export const registerUser = (formData) => API.post("/auth/signup", formData);
export const loginUser = (formData) => API.post("/auth/login", formData);


export const markAttendance = (data) => API.post("/attendance/mark", data);
export const getAttendance = (userId) => API.get(`/attendance/${userId}`);


