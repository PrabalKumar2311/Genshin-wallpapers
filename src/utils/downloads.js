// utils/downloads.js

const KEY = "downloaded_wallpapers";

/**
 * Get all downloaded entries
 */
export function getDownloads() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

/**
 * Add a download entry
 * @param {Object} wallpaper - The wallpaper object (must contain _id, name, imageUrl, etc.)
 * @param {Object} options - { resolution: string, type: 'original' | 'resized' }
 */
export function addDownload(wallpaper, options = {}) {
  const downloads = getDownloads();

  const newEntry = {
    id: Date.now(),
    _id: wallpaper._id,
    name: wallpaper.name,
    imageUrl: wallpaper.imageUrl,
    file: wallpaper.file,
    region: wallpaper.region,
    tags: wallpaper.tags,
    resolution: options.resolution || wallpaper.resolution || "Original",
    type: options.type || "original",
    downloadedAt: new Date().toISOString(),
  };

  // ❌ remove existing entry with same wallpaper _id
  const filtered = downloads.filter(
    (entry) => entry._id !== wallpaper._id
  );

  // ✅ add new one at top
  const updated = [newEntry, ...filtered];

  localStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
}

/**
 * Remove a specific download entry by its unique id
 */
export function removeDownload(entryId) {
  const downloads = getDownloads();
  const updated = downloads.filter(entry => entry.id !== entryId);
  localStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
}

/**
 * Clear all download history
 */
export function clearDownloads() {
  localStorage.setItem(KEY, JSON.stringify([]));
}