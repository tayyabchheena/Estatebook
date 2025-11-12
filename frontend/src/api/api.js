import instance from "./apiConfig";
import axios from 'axios';

const API_URL = 'http://localhost:4000/api/auth'; // Update with your backend API URL


function headers() {
  return {
    "Content-Type": "application/json",
    // "x-access-token": token(),
  };
}

// Signup API call
export const register = async (values) => {
  try {
    const response = await axios.post(`${API_URL}/signup`, values);
    return response;
  } catch (error) {
    throw error;
  }
};

// Login API call
export const login = async (values) => {
  try {
    const response = await axios.post(`${API_URL}/login`, values, { withCredentials: true });
    return response;
  } catch (error) {
    throw error;
  }
};
export function addInventory(data) {
  return instance.post("/addInventory/addInventory", data, {
    headers: headers(),
  });
}
export function getInventory() {
  return instance.get("/addInventory/getInventory", { headers: headers() });
}
