import axios from "axios";

const API_URL = "http://localhost:8080";

export const login = async (loginData) => {

  const response = await axios.post(
    `${API_URL}/auth/login`,
    loginData,
    {
      withCredentials: true
    }
  );

  return response.data;
};

export const logout = async () => {

  return axios.post(
    `${API_URL}/auth/logout`,
    {},
    {
      withCredentials: true
    }
  );
};