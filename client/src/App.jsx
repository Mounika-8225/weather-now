import { useState } from "react";
import axios from "axios";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  const getWeather = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/weather/${city}`);
      setWeather(res.data);

      const forecastRes = await axios.get(
        `http://localhost:4000/forecast/${city}`
      );
      setForecast(forecastRes.data);
    } catch (err) {
      console.error("Error fetching weather:", err);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1 style={{ fontSize: "42px", color: "#222" }}>🌤️ Weather Now</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{
            padding: "10px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid gray",
            marginRight: "10px",
          }}
        />

        <button
          onClick={getWeather}
          style={{
            padding: "10px 15px",
            fontSize: "16px",
            borderRadius: "8px",
            background: "#007bff",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Get Weather
        </button>
      </div>

      {weather && (
        <div style={{ marginTop: "20px" }}>
          <h2>{weather.name}</h2>
          <p>Temperature: {weather.main.temp} °C</p>
          <p>Condition: {weather.weather[0].description}</p>
        </div>
      )}

      {/* 5-day forecast cards */}
      {forecast.length > 0 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            flexWrap: "wrap",
            marginTop: "30px",
          }}
        >
          {forecast.map((day, i) => (
            <div
              key={i}
              style={{
                width: "150px",
                background: "#f2f2f2",
                padding: "15px",
                borderRadius: "10px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              }}
            >
              <h4>{new Date(day.dt_txt).toLocaleDateString()}</h4>
              <img
                src={`http://openweathermap.org/img/w/${day.weather[0].icon}.png`}
                alt="icon"
              />
              <p>{day.main.temp} °C</p>
              <p>{day.weather[0].description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
