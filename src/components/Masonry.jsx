import React, { useState } from "react";
import SubHeading from "./SubHeading";
import { useNavigate } from "react-router-dom";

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

  // ❤️ LIKE FUNCTION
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
    <div className="px-10">
      <SubHeading
        heading="Popular wallpapers"
        color="text-(--text)"
        padding="px-0"
      />

      <div className="columns-1 sm:columns-2 md:columns-2 lg:columns-3 gap-4 pt-8 ">
        {images.map((image, index) => {
          return (
            <div
              key={image._id}
              onClick={() => openImage(image)}
              className="mb-4 break-inside-avoid rounded-2xl overflow-hidden relative group cursor-pointer"
            >
              {/* 🧊 Skeleton */}
              {!loaded[index] && (
                <div className="w-full h-[250px] rounded-2xl bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 animate-pulse" />
              )}

              {/* 🖼 Image */}
              <img
                src={image.imageUrl}
                alt={image.name}
                onLoad={() => handleLoad(index)}
                className={`w-full h-auto object-cover transition duration-500 ${
                  loaded[index] ? "opacity-100" : "opacity-0 absolute"
                }`}
                loading="lazy"
              />

              {/* 🎯 Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition duration-300 flex items-end justify-between p-3">
                {/* TITLE */}
                <p className="text-2xl md:text-3xl text-white font-bold opacity-0 group-hover:opacity-100 transition">
                  {image.name}
                </p>

                {/* ACTIONS */}
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition">
                  {/* ❤️ LIKE */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // 🚫 prevent navigation
                      likeWallpaper(image._id);
                    }}
                    className="bg-white text-black text-sm px-3 py-1 rounded-full hover:bg-gray-200 transition"
                  >
                    ❤️ {image.stats?.likes || 0}
                  </button>

                  {/* 👁 VIEW */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openImage(image);
                    }}
                    className="bg-white text-black text-sm px-3 py-1 rounded-full hover:bg-gray-200 transition"
                  >
                    View
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Masonry;
