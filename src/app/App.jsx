import { useWeather } from "../features/weather/hooks/useWeather.js";

export default function App() {
  const { status, error, data, loadFromMyLocation } = useWeather();

  return (
    <div style={{ padding: 40, color: "white" }}>
      <h1>Météo autour de moi 🌍</h1>

      <button
        onClick={loadFromMyLocation}
        style={{ padding: "10px 14px", borderRadius: 10, cursor: "pointer" }}
      >
        Rafraîchir ma position
      </button>

      {status === "loading" && <p>Chargement…</p>}
      {status === "error" && <p style={{ color: "salmon" }}>{error}</p>}

      {status === "success" && data && (
        <div style={{ marginTop: 16 }}>
          <h2 style={{ margin: 0 }}>{data.name}</h2>
          <div style={{ fontSize: 54, fontWeight: 800 }}>{data.temp}°C</div>
          <div>{data.desc}</div>
          <div style={{ opacity: 0.85, marginTop: 6 }}>
            Ressenti {data.feels}°C · Humidité {data.humidity}% · Vent {data.wind} m/s
          </div>
          {data.icon ? (
            <img
              alt="icône météo"
              src={`https://openweathermap.org/img/wn/${data.icon}@2x.png`}
              width="90"
              height="90"
            />
          ) : null}
        </div>
      )}
    </div>
  );
}
