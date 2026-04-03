// utils/viewHistory.js

const KEY = "view_history";

/**
 * Get all viewed entries
 */
export function getViewHistory() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

/**
 * Add a view entry (if already exists, move to front and update timestamp)
 * @param {Object} wallpaper - The wallpaper object (must contain _id, name, imageUrl, etc.)
 */
export function addView(wallpaper) {
  let history = getViewHistory();

  // Remove existing entry with same _id (if any)
  history = history.filter(entry => entry._id !== wallpaper._id);

  // Create new entry with timestamp
  const newEntry = {
    id: Date.now(), // unique ID for removal
    _id: wallpaper._id,
    name: wallpaper.name,
    imageUrl: wallpaper.imageUrl,
    file: wallpaper.file,
    region: wallpaper.region,
    tags: wallpaper.tags,
    resolution: wallpaper.resolution,
    viewedAt: new Date().toISOString(),
  };

  // Add to front
  const updated = [newEntry, ...history];

  // Keep only last 50 viewed items to avoid bloating localStorage
  if (updated.length > 50) updated.pop();

  localStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
}

/**
 * Remove a specific view entry by its unique id
 */
export function removeView(entryId) {
  const history = getViewHistory();
  const updated = history.filter(entry => entry.id !== entryId);
  localStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
}

/**
 * Clear all view history
 */
export function clearViewHistory() {
  localStorage.setItem(KEY, JSON.stringify([]));
}