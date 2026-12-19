

require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  "https://priyanka-srm.github.io",
  "http://127.0.0.1:5500",
  "http://localhost:5500",
  "http://127.0.0.1:8080",
  "http://localhost:8080",
];

app.use(
  cors({
    origin: allowedOrigins,
  })
);

app.use(express.json());

const API_KEY = process.env.OPENWEATHER_API_KEY;

const WEATHER_URL =
  "https://api.openweathermap.org/data/2.5/weather";

const GEO_URL =
  "https://api.openweathermap.org/geo/1.0/direct";

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "Weather Dashboard API is running",
  });
});

// Current weather by city or coordinates
app.get("/api/weather", async (req, res) => {
  try {
    if (!API_KEY) {
      return res.status(500).json({
        message: "API configuration missing",
      });
    }

    const { city, lat, lon } = req.query;

    if (!city && (lat === undefined || lon === undefined)) {
      return res.status(400).json({
        message: "City or coordinates required",
      });
    }

    const params = new URLSearchParams({
      appid: API_KEY,
      units: "metric",
    });

    if (city) {
      params.set("q", city);
    } else {
      params.set("lat", lat);
      params.set("lon", lon);
    }

    const response = await fetch(
      `${WEATHER_URL}?${params}`
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        message: data.message || "Unable to fetch weather",
      });
    }

    res.json(data);
  } catch (error) {
    console.error("Weather API error:", error);

    res.status(500).json({
      message: "Weather service unavailable",
    });
  }
});

// City suggestions
app.get("/api/geo", async (req, res) => {
  try {
    if (!API_KEY) {
      return res.status(500).json({
        message: "API configuration missing",
      });
    }

    const { q } = req.query;

    if (!q || !q.trim()) {
      return res.json([]);
    }

    const params = new URLSearchParams({
      q: q.trim(),
      limit: "5",
      appid: API_KEY,
    });

    const response = await fetch(
      `${GEO_URL}?${params}`
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        message: data.message || "Unable to fetch city suggestions",
      });
    }

    res.json(data);
  } catch (error) {
    console.error("Geo API error:", error);

    res.status(500).json({
      message: "Location service unavailable",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Weather API server running on port ${PORT}`);
});
