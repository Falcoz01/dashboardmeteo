export async function getJSON(url) {
  const res = await fetch(url);
  const json = await res.json().catch(() => null);

  if (!res.ok) {
    const msg = json?.message || `Erreur HTTP ${res.status}`;
    throw new Error(msg);
  }
  return json;
}
