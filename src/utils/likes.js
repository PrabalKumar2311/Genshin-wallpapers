const KEY = "liked_wallpapers";

// 🔥 GET ALL
export function getLikedWallpapers() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

// 🔥 CHECK IF LIKED
export function isLiked(id) {
  const items = getLikedWallpapers();
  return items.some((item) => item._id === String(id));
}

// 🔥 TOGGLE LIKE
export function toggleLike(wallpaper) {
  const items = getLikedWallpapers();

  const exists = items.find((item) => item._id === wallpaper._id);

  let updated;

  if (exists) {
    // ❌ remove
    updated = items.filter((item) => item._id !== wallpaper._id);
  } else {
    // ✅ add FULL object
    updated = [...items, wallpaper];
  }

  localStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
}