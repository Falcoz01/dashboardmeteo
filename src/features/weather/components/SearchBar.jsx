export default function SearchBar({ query, onQueryChange, onSubmit, onMyLocation, status }) {
  return (
    <div className="searchRow">
      <input
        className="input"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Rechercher une ville (ex: Lyon, FR)..."
      />
      <button className="btn" onClick={onMyLocation} disabled={status === "loading"} type="button">
        Ma position
      </button>
      <button className="btn btnPrimary" onClick={onSubmit} disabled={status === "loading"} type="button">
        Rechercher
      </button>
    </div>
  );
}
