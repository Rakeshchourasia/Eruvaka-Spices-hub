export const getImageUrl = (path) => {
  const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

  if (!path) return "https://placehold.co/200";

  // If already a full URL, return as-is
  if (path.startsWith("http")) return path;

  const url = `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;
  return url;
};
