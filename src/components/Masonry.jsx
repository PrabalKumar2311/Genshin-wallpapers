import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SubHeading from "./SubHeading";

function Masonry({ images, setWallpapers }) {
  const [loaded, setLoaded] = useState({});
  const navigate = useNavigate();

  // 🧠 IMAGE LOAD
  function handleLoad(index) {
    setLoaded((prev) => ({ ...prev, [index]: true }));
  }

  // 🚀 NAVIGATE TO DETAIL PAGE
  function openImage(image) {
    navigate(`/wallpaper/${image._id}`);
  }

  // ❤️ LIKE FUNCTION (kept for future use, not rendered in UI)
  async function likeWallpaper(id) {
    try {
      await fetch(`http://localhost:3000/wallpapers/like/${id}`, {
        method: "PUT",
      });

      setWallpapers((prev) =>
        prev.map((img) =>
          img._id === id
            ? {
                ...img,
                stats: {
                  ...img.stats,
                  likes: (img.stats?.likes || 0) + 1,
                },
              }
            : img,
        ),
      );
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="px-4 md:px-8">
      {/* <SubHeading
        heading="Featured"
        color="text-(--text)"
        padding="px-4 md:px-8"
      /> */}

      {/* Masonry Columns */}
      <div className="columns-1 sm:columns-2 md:columns-2 lg:columns-3 gap-4">
        {images.map((image, index) => (
          <div
            key={image._id}
            onClick={() => openImage(image)}
            className="mb-4 break-inside-avoid relative rounded-2xl overflow-hidden group cursor-pointer"
          >
            {/* Skeleton */}
            {!loaded[index] && (
              <div className="w-full h-62.5 rounded-2xl bg-linear-to-r from-gray-300 via-gray-200 to-gray-300 animate-pulse" />
            )}

            {/* Image */}
            <img
              src={image.imageUrl}
              alt={image.name}
              onLoad={() => handleLoad(index)}
              className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              loading="lazy"
            />

            {/* Gradient Overlay */}
            <div className="
              absolute inset-0 
              bg-linear-to-t 
              from-black/80 via-black/40 to-transparent
              opacity-0 group-hover:opacity-100
              transition duration-300
            " />

            {/* Content (Name + Resolution) */}
            <div className="absolute inset-0 flex flex-col justify-end p-4">
              <h3 className="
                text-lg font-semibold text-white
                opacity-0 group-hover:opacity-100
                translate-y-2 group-hover:translate-y-0
                transition duration-300
              ">
                {image.name}
              </h3>

              <p className="
                text-xs text-white/70
                opacity-0 group-hover:opacity-100
                translate-y-3 group-hover:translate-y-0
                transition duration-300
              ">
                {image.resolution || image.file?.resolution || "HD"} px
              </p>
            </div>

            {/* Hover Border */}
            <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Masonry;