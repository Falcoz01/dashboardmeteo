import { getJSON } from "../../../services/http.js";

const API_BASE = "https://api.openweathermap.org/data/2.5/weather";

function getApiKey() {
  const apiKey = import.meta.env.VITE_OWM_API_KEY;
  if (!apiKey) {
    throw new Error("Clé API manquante. Ajoute VITE_OWM_API_KEY dans .env puis redémarre.");
  }
  return apiKey;
}

export async function fetchCurrentWeatherByCoords(lat, lon) {
  const apiKey = getApiKey();
  const url =
    `${API_BASE}?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}` +
    `&appid=${encodeURIComponent(apiKey)}&units=metric&lang=fr`;
  return getJSON(url);
}
