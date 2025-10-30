import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = process.env.OPENWEATHER_API_KEY;

// 👉 Current weather
app.get("/weather/:city", async (req, res) => {
  const { city } = req.params;
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "City not found" });
  }
});

// 👉 5-day forecast
app.get("/forecast/:city", async (req, res) => {
  const { city } = req.params;
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );

    // Group by day (every 8 entries = 24h)
    const forecast = [];
    for (let i = 0; i < response.data.list.length; i += 8) {
      forecast.push(response.data.list[i]);
    }
    res.json(forecast);
  } catch (error) {
    res.status(500).json({ error: "Forecast not available" });
  }
});

app.listen(4000, () => console.log("✅ Server running on port 4000"));
