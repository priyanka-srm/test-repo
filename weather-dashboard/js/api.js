
/* ==========================================
   API FUNCTIONS
========================================== */

import { state } from "./state.js";

const API_BASE_URL = "https://weather-dashboard-api-c9p9.onrender.com";

/* ==========================================
   FETCH WEATHER
========================================== */

export async function fetchWeather(city) {
  try {
    if (state.controller) {
      state.controller.abort();
    }

    state.controller = new AbortController();

    const url = `${API_BASE_URL}/api/weather?city=${encodeURIComponent(city)}`;

    const response = await fetch(url, {
      signal: state.controller.signal,
    });

    const data = await response.json();

    if (response.status === 404) {
      throw new Error("City not found");
    }

    if (response.status === 401) {
      throw new Error("Invalid API Key");
    }

    if (!response.ok) {
      throw new Error(data.message || "Unable to fetch weather");
    }

    return data;
  } catch (error) {
    if (error.name === "AbortError") {
      return null;
    }

    throw error;
  }
}

/* ==========================================
   CITY SUGGESTIONS
========================================== */

export async function fetchCitySuggestions(query) {
  if (!query.trim()) {
    return [];
  }

  try {
    const url = `${API_BASE_URL}/api/geo?q=${encodeURIComponent(query)}`;

    const response = await fetch(url);

    if (!response.ok) {
      return [];
    }

    return await response.json();
  } catch {
    return [];
  }
}

/* ==========================================
   CURRENT LOCATION
========================================== */

export function getCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve(position);
      },
      () => {
        reject(new Error("Location access denied."));
      },
    );
  });
}

/* ==========================================
   FETCH WEATHER USING COORDINATES
========================================== */

export async function fetchWeatherByCoords(latitude, longitude) {
  const url = `${API_BASE_URL}/api/weather?lat=${latitude}&lon=${longitude}`;

  const response = await fetch(url);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Unable to fetch current location weather."
    );
  }

  return data;
}
