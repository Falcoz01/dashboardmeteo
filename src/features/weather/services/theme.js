// Déduit jour/nuit à partir du "timezone offset" OpenWeather (en secondes)
// et de l'heure actuelle UTC.
export function getCityLocalDate(timezoneOffsetSeconds) {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60_000;
  const cityMs = utcMs + (timezoneOffsetSeconds ?? 0) * 1000;
  return new Date(cityMs);
}

export function isNightAtCity(timezoneOffsetSeconds) {
  const d = getCityLocalDate(timezoneOffsetSeconds);
  const h = d.getHours();
  return h >= 20 || h < 6;
}

// OpenWeather "main" possibles : Clear, Clouds, Rain, Drizzle, Thunderstorm, Snow, Mist, Fog, Haze, Smoke, Dust, Sand, Ash, Squall, Tornado
export function mapCondition(main) {
  const m = (main || "").toLowerCase();
  if (m.includes("thunder")) return "thunder";
  if (m.includes("snow")) return "snow";
  if (m.includes("rain") || m.includes("drizzle")) return "rain";
  if (m.includes("cloud")) return "clouds";
  if (m.includes("mist") || m.includes("fog") || m.includes("haze") || m.includes("smoke") || m.includes("dust") || m.includes("sand") || m.includes("ash"))
    return "mist";
  if (m.includes("clear")) return "clear";
  return "clear";
}

// Palettes : 2 accents + fond + optionnel "panel tint"
const THEMES = {
  day: {
    clear:   { bg: "#071224", a1: "#4aa3ff", a2: "#7c4dff" },
    clouds:  { bg: "#071224", a1: "#6fb7ff", a2: "#6a7cff" },
    rain:    { bg: "#06101f", a1: "#3cc3ff", a2: "#4d7cff" },
    thunder: { bg: "#050a16", a1: "#8a5cff", a2: "#2bd4ff" },
    snow:    { bg: "#08162a", a1: "#b8e2ff", a2: "#7aa7ff" },
    mist:    { bg: "#071224", a1: "#8fb3ff", a2: "#9a7cff" },
  },
  night: {
    clear:   { bg: "#040814", a1: "#6a5cff", a2: "#3cc3ff" },
    clouds:  { bg: "#040814", a1: "#5f7cff", a2: "#5c6bff" },
    rain:    { bg: "#030711", a1: "#2bd4ff", a2: "#5c6bff" },
    thunder: { bg: "#02040b", a1: "#b06bff", a2: "#2bd4ff" },
    snow:    { bg: "#040b18", a1: "#d7f0ff", a2: "#7aa7ff" },
    mist:    { bg: "#040814", a1: "#9aa7ff", a2: "#7c4dff" },
  },
};

export function pickTheme({ isNight, condition }) {
  const mode = isNight ? "night" : "day";
  const key = condition || "clear";
  return THEMES[mode][key] || THEMES[mode].clear;
}

export function applyThemeToRoot(theme) {
  const root = document.documentElement;
  root.style.setProperty("--bg", theme.bg);
  root.style.setProperty("--accent1", theme.a1);
  root.style.setProperty("--accent2", theme.a2);
}
