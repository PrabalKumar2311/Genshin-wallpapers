import React from "react";
import SubHeading from "./SubHeading";
// import { wallpapers } from "../data";
import { useNavigate } from "react-router-dom";

function VersionSection({wallpapers}) {
  const navigate = useNavigate();

  return (
    <div className="px-4 md:px-8 py-10 text-white">
      {/* 🔥 HEADING */}
      <SubHeading
        heading="Version Wallpapers"
        color="text-(--text)"
        padding="px-0"
      />

      {/* 🔥 GRID */}
      <div
        className="
        mt-4
        grid 
        grid-cols-1 
        sm:grid-cols-2 
        md:grid-cols-3 
        lg:grid-cols-4 
        gap-5
      "
      >
        {wallpapers
  .filter(w => w.category === "region")
  .sort((a, b) => parseFloat(b.name) - parseFloat(a.name)) // DESC
  .slice(0, 4).map((item, index) => {
          const isLast = index === 3;

          return (
            <div
              key={item._id}
              onClick={() =>
                isLast
                  ? navigate("/version") // 👉 VIEW ALL
                  : navigate(`/wallpaper/${item._id}`) // 👉 NORMAL CARD
              }
              className="h-[170px] relative rounded-2xl overflow-hidden group cursor-pointer"
            >
              {/* IMAGE */}
              <img
                src={item.imageUrl}
                alt={item.name}
                className={`
                  w-full h-full object-cover transition duration-500
                  ${
                    isLast
                      ? "blur-sm scale-110"
                      : "group-hover:scale-110"
                  }
                `}
              />

              {/* GRADIENT */}
              <div
                className={`
                  absolute inset-0 bg-gradient-to-t 
                  ${
                    isLast
                      ? "from-black/80 via-black/60 to-black/40"
                      : "from-black/80 via-black/30 to-transparent"
                  }
                  transition
                `}
              />

              {/* NORMAL CARD CONTENT */}
              {!isLast && (
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="text-lg font-semibold">
                    {item.name}
                  </h3>

                  <p className="text-xs text-white/70">
                    {item.region} • {item.resolution}
                  </p>
                </div>
              )}

              {/* 🔥 VIEW ALL CARD */}
              {isLast && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <h3 className="text-lg font-semibold mb-2">
                    View All
                  </h3>

                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // 💥 prevent parent click conflict
                      navigate("/version");
                    }}
                    className="
                      px-4 py-1.5 text-sm rounded-full
                      bg-white/10 border border-white/20
                      hover:bg-white/20 transition
                    "
                  >
                    Explore →
                  </button>
                </div>
              )}

              {/* BORDER */}
              <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default VersionSection;