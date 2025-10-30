import axios from "axios";

const API_URL = "http://localhost:4000";

export const getWeather = async (city) => {
  try {
    const response = await axios.get(`${API_URL}/weather/${city}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching weather:", error);
    throw error;
  }
};
