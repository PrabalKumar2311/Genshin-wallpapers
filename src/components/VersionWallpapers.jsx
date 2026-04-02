import React from "react";

// ✅ IMPORT YOUR STATIC DATA DIRECTLY
import { wallpapers } from "../data";

function VersionWallpapers() {
  return (
    <div className="px-4 md:px-8 py-10">
      {/* 🔥 HEADING */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-wide">
          ✨ Version Wallpapers
        </h2>

        <span className="text-sm text-white/50">Curated drops</span>
      </div>

      {/* 🔥 HORIZONTAL SCROLL */}
      <div className="flex gap-5 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory scroll-smooth">
        {wallpapers.map((item) => (
          <div
            key={item.id}
            className="min-w-[260px] h-[170px] relative rounded-2xl overflow-hidden group cursor-pointer snap-start shrink-0"
          >
            {/* IMAGE */}
            <img
              src={item.src}
              alt={item.name}
              className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
            />

            {/* GRADIENT OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:from-black/90 transition" />

            {/* CONTENT */}
            <div className="absolute inset-0 flex flex-col justify-end p-4">
              <h3 className="text-lg font-semibold">{item.name}</h3>

              <p className="text-xs text-white/70">
                {item.region} • {item.resolution}
              </p>
            </div>

            {/* HOVER BORDER */}
            <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default VersionWallpapers;
