import axios from "axios";

const API_URL = "http://localhost:9000/doctors";

// Get All Doctors
export const getDoctors = () => {
  return axios.get(API_URL);
};

// Add Doctor
export const addDoctor = (doctor) => {
  return axios.post(API_URL, doctor);
};

// Update Doctor
export const updateDoctor = (id, doctor) => {
  return axios.put(`${API_URL}/${id}`, doctor);
};

// Delete Doctor
export const deleteDoctor = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};