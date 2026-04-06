import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SubHeading from "./SubHeading";

function Masonry({ images, withPadding = true }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  // 🧠 GLOBAL LOADING (like RegionalSystemSection)
  useEffect(() => {
    if (images && images.length > 0) {
      const timer = setTimeout(() => setLoading(false), 300);
      return () => clearTimeout(timer);
    }
  }, [images]);

  // 🚀 NAVIGATION
  function openImage(image) {
    navigate(`/wallpaper/${image._id}`);
  }

  function getOptimizedUrl(url) {
    return url.replace("/upload/", "/upload/w_800,q_auto,f_auto/");
  }

  return (
    <div className={withPadding ? "px-4 md:px-8" : ""}>
      {/* 🔥 MASONRY */}
      <div className="columns-1 sm:columns-2 md:columns-2 lg:columns-3 gap-4 mt-4">
        {/* 🧊 SKELETON */}
        {loading &&
          Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="mb-4 break-inside-avoid h-50 md:h-43 xl:h-60 rounded-2xl bg-(--text)/20 animate-pulse relative overflow-hidden"
            />
          ))}

        {/* 🔥 REAL DATA */}
        {!loading &&
          images.map((image) => {
              const optimizedUrl = getOptimizedUrl(image.imageUrl);

              return (
            <div
              key={image._id}
              onClick={() => openImage(image)}
              className="mb-4 break-inside-avoid relative rounded-2xl overflow-hidden group cursor-pointer shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
            >
              {/* IMAGE */}
              <img
                src={optimizedUrl}
                alt={image.name}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                loading="lazy"
              />

              {/* GRADIENT */}
              <div
                className="
                  absolute inset-0 
                  bg-linear-to-t 
                  from-black/80 via-black/40 to-transparent
                  opacity-0 group-hover:opacity-100
                  transition duration-300
                "
              />

              {/* CONTENT */}
              <div className="absolute inset-0 flex flex-col justify-end p-4">
                <h3
                  className="
                    text-lg font-semibold text-white
                    opacity-0 group-hover:opacity-100
                    translate-y-2 group-hover:translate-y-0
                    transition duration-300
                  "
                >
                  {image.name}
                </h3>

                <p
                  className="
                    text-xs text-white/70
                    opacity-0 group-hover:opacity-100
                    translate-y-3 group-hover:translate-y-0
                    transition duration-300
                  "
                >
                  {image.file?.resolution || "Unknown"} px
                </p>
              </div>

              {/* BORDER */}
              <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition" />
            </div>
          )})}
      </div>
    </div>
  );
}

export default Masonry;
