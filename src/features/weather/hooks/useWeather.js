import { useEffect, useState } from "react";
import { fetchCurrentWeatherByCoords } from "../services/weather-api.js";

function normalize(json) {
  return {
    name: `${json.name}${json.sys?.country ? ", " + json.sys.country : ""}`,
    temp: Math.round(json.main?.temp),
    feels: Math.round(json.main?.feels_like),
    humidity: json.main?.humidity,
    wind: Math.round(json.wind?.speed),
    desc: json.weather?.[0]?.description ?? "",
    icon: json.weather?.[0]?.icon ?? "",
  };
}

export function useWeather() {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");
  const [data, setData] = useState(null);

  function loadFromMyLocation() {
    if (!("geolocation" in navigator)) {
      setStatus("error");
      setError("La géolocalisation n’est pas supportée par ce navigateur.");
      return;
    }

    setStatus("loading");
    setError("");

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const json = await fetchCurrentWeatherByCoords(latitude, longitude);
          setData(normalize(json));
          setStatus("success");
        } catch (e) {
          setStatus("error");
          setError(e?.message || "Erreur API");
        }
      },
      (geoErr) => {
        setStatus("error");
        if (geoErr.code === 1) setError("Permission refusée : autorise la localisation dans le navigateur.");
        else if (geoErr.code === 2) setError("Position indisponible. Réessaie.");
        else setError("Délai dépassé pour obtenir ta position. Réessaie.");
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
    );
  }

  // Charge automatiquement au démarrage
  useEffect(() => {
    loadFromMyLocation();
  }, []);

  return { status, error, data, loadFromMyLocation };
}
