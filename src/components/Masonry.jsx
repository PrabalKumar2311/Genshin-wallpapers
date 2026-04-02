import React, { useState } from "react";

function Masonry({ images, setWallpapers }) {
  const [loaded, setLoaded] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);

  function handleLoad(index) {
    setLoaded((prev) => ({ ...prev, [index]: true }));
  }

  function openImage(image) {
    setSelectedImage(image);
  }

  function closeImage() {
    setSelectedImage(null);
  }

  // ❤️ LIKE FUNCTION

// const API = import.meta.env.VITE_API_URL;

async function likeWallpaper(id) {
  try {
    await fetch(`http://localhost:3000/wallpapers/like/${id}`, {
      method: "PUT",
    });

    setWallpapers((prev) =>
      prev.map((img) =>
        img._id === id ? { ...img, likes: (img.likes || 0) + 1 } : img
      )
    );
  } catch (err) {
    console.error(err);
  }
}

  return (
    <>
      {/* Grid */}
      <div className="columns-1 sm:columns-2 md:columns-2 lg:columns-3 gap-4 p-4 md:p-8">
        {images.map((image, index) => {
          return (
            <div
              key={image._id}
              className="mb-4 break-inside-avoid rounded-2xl overflow-hidden relative group cursor-pointer"
              onClick={() => openImage(image)}
            >
              {/* Skeleton */}
              {!loaded[index] && (
                <div className="w-full h-[250px] rounded-2xl bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 animate-pulse" />
              )}

              {/* Image */}
              <img
                src={image.imageUrl}
                alt={image.name}
                onLoad={() => handleLoad(index)}
                className={`w-full h-auto object-cover transition duration-500 ${
                  loaded[index] ? "opacity-100" : "opacity-0 absolute"
                }`}
                loading="lazy"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition duration-300 flex items-end justify-between p-3">
                <p className="text-xl font-bold opacity-0 group-hover:opacity-100 transition">
                  {image.name}
                </p>

                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition">
                  {/* ❤️ LIKE */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      likeWallpaper(image._id);
                    }}
                    className="bg-white text-black text-xs px-3 py-1 rounded-full"
                  >
                    ❤️ {image.likes || 0}
                  </button>

                  {/* VIEW */}
                  <button className="bg-white text-black text-xs px-3 py-1 rounded-full">
                    View
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          {/* Container */}
          <div className="bg-[#111] rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-2xl">
            {/* Image */}
            <div className="flex-1 bg-black flex items-center justify-center">
              <img
                src={selectedImage.imageUrl}
                className="max-h-[80vh] w-full object-contain"
              />
            </div>

            {/* Details Panel */}
            <div className="w-full md:w-[350px] p-5 flex flex-col gap-5 bg-white/5 backdrop-blur-xl border-l border-white/10">
              {/* Title */}
              <h2 className="text-lg font-semibold">
                {selectedImage.name}
              </h2>

              {/* Region */}
              <p className="text-sm text-white/60">
                Region: {selectedImage.region || "Unknown"}
              </p>

              {/* Resolution */}
              <p className="text-sm text-white/60">
                Resolution: {selectedImage.resolution || "HD"}
              </p>

              {/* Tags */}
              <div>
                <p className="text-sm text-white/60 mb-2">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {(selectedImage.tags || []).map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full bg-white/10 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 mt-auto">
                {/* Download */}
                <a
                  href={selectedImage.imageUrl}
                  download
                  className="w-full text-center bg-white text-black py-2 rounded-lg font-medium hover:bg-gray-200 transition"
                >
                  ⬇ Download
                </a>

                {/* Share */}
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(selectedImage.imageUrl);
                    alert("Link copied!");
                  }}
                  className="w-full bg-white/10 py-2 rounded-lg hover:bg-white/20 transition"
                >
                  🔗 Share
                </button>

                {/* Close */}
                <button
                  onClick={closeImage}
                  className="text-sm text-white/50 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>

          {/* Click outside */}
          <div
            className="absolute inset-0 -z-10"
            onClick={closeImage}
          />
        </div>
      )}
    </>
  );
}

export default Masonry;