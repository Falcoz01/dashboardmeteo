export default function WeatherCard({ data }) {
  return (
    <div>
      <div className="muted">{data.name}</div>
      <div className="bigTemp">{data.temp}°C</div>
      <div className="muted">{data.desc}</div>
    </div>
  );
}
