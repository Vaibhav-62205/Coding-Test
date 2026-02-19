export function cn(...inputs) {
  return inputs.filter(Boolean).join(" ");
}

export function formatDate(dateString) {
  if (!dateString) return "Unknown";
  const date = new Date(dateString);
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

export function cmToMeters(cm) {
  if (!cm || cm === "unknown") return "Unknown";
  return (parseFloat(cm) / 100).toFixed(2) + " m";
}

export function formatMass(mass) {
  if (!mass || mass === "unknown") return "Unknown";
  return mass + " kg";
}

export function getCharacterId(url) {
  if (!url) return "0";
  const parts = url.replace(/\/$/, "").split("/");
  return parts[parts.length - 1];
}

export function getRandomSilhouette(id) {
  const icons = ["🌌", "⚔️", "🚀", "🛸", "🌟", "💫", "🔭", "🌠", "☄️", "🪐"];
  return icons[parseInt(id) % icons.length];
}
