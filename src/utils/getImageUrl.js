// Helper to safely format image URLs returned from backend
export const getImageUrl = (imagePath) => {
  if (!imagePath) return "https://via.placeholder.com/150";
  // If it's already a full HTTP URL, return as is
  if (imagePath.startsWith("http")) return imagePath;
  // If it's an uploads path, prepend the backend URL
  if (imagePath.startsWith("/uploads")) {
    return `http://localhost:5000${imagePath}`;
  }
  // If it's just a filename, assume it's in /uploads/
  return `http://localhost:5000/uploads/${imagePath}`;
};
