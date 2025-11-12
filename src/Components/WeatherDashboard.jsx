import React, { useState, useEffect } from "react";
import axios from "axios";

const CITY = "Bhubaneswar";

const LAT = 20.2961;
const LON = 85.8245;

const getWeatherDetails = (code) => {
  const weatherMap = {
    0: { text: "Clear sky ☀️" },
    1: { text: "Mainly clear 🌤" },
    2: { text: "Partly cloudy ⛅" },
    3: { text: "Overcast ☁️" },
    45: { text: "Fog 🌫" },
    48: { text: "Depositing rime fog 🌫" },
    51: { text: "Light drizzle 🌦" },
    61: { text: "Light rain 🌧" },
    71: { text: "Snowfall ❄️" },
    95: { text: "Thunderstorm ⛈" },
  };
  return weatherMap[code] || { text: "Unknown Weather" };
};

function WeatherDashboard() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  const mockData = {
    city: CITY,
    temperature: 28,
    windspeed: 2.5,
    code: 0,
  };

  const fetchWeather = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current_weather=true`
      );

      const current = response.data.current_weather;
      setWeather({
        city: CITY,
        temperature: current.temperature,
        windspeed: current.windspeed,
        code: current.weathercode,
      });
    } catch (err) {
      console.error("Weather fetch error:", err);
      setError("Failed to fetch weather data. Showing sample data.");
      setWeather(mockData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
    const interval = setInterval(fetchWeather, 5 * 60 * 1000); 
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (weather) {
      document.title = `🌡 ${weather.temperature}°C - ${weather.city}`;
    }
  }, [weather]);

  if (loading) return <p>Loading weather data...</p>;

  const details = getWeatherDetails(weather.code);

  return (
    <div className="weather-card" style={styles.card}>
      <h2 style={styles.city}>{weather.city}</h2>
      <p style={styles.desc}>{details.text}</p>
      <h3 style={styles.temp}>{weather.temperature}°C</h3>
      <p>Wind Speed: {weather.windspeed} m/s</p>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button style={styles.button} onClick={fetchWeather}>
        🔄 Refresh
      </button>
    </div>
  );
}

const styles = {
  card: {
    background: "#f0f8ff",
    borderRadius: "15px",
    padding: "20px",
    width: "250px",
    margin: "20px auto",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  city: {
    color: "#333",
  },
  desc: {
    textTransform: "capitalize",
    fontSize: "18px",
  },
  temp: {
    fontSize: "24px",
    fontWeight: "bold",
  },
  button: {
    marginTop: "10px",
    padding: "8px 15px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#007BFF",
    color: "white",
    cursor: "pointer",
  },
};

export default WeatherDashboard;
