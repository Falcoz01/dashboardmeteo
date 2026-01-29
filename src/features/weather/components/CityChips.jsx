export default function CityChips() {
  const cities = ["Paris, FR", "Lyon, FR", "Marseille, FR", "Toulouse, FR"];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      {cities.map((c) => (
        <button key={c} className="btn" style={{ borderRadius: 999 }}>
          {c}
        </button>
      ))}
    </div>
  );
}
