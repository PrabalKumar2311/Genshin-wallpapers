import { ArrowRight } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function RegionalSystemSection({ wallpapers }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (wallpapers && wallpapers.length > 0) {
      setTimeout(() => setLoading(false), 300);
    }
  }, [wallpapers]);

  function getOptimizedUrl(url) {
    return url.replace("/upload/", "/upload/w_800,q_auto,f_auto/");
  }

  return (
    <div className="px-4 md:px-8 pb-10 text-white">
      <div
        className="
        mt-4
        grid 
        grid-cols-1 
        sm:grid-cols-2 
        lg:grid-cols-3
        xl:grid-cols-4 
        gap-5
      "
        role="region"
        aria-label="Regional systems wallpapers"
      >
        {/* 🧊 SKELETON */}
        {loading &&
          Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-60 md:h-60 xl:h-50 rounded-2xl bg-(--text)/20 animate-pulse relative overflow-hidden"
            ></div>
          ))}

        {/* 🔥 REAL DATA */}
        {!loading &&
          wallpapers
            .filter((w) => w.category === "regional-system")
            .sort((a, b) => parseFloat(b.name) - parseFloat(a.name))
            .slice(0, 4)
            .map((item, index) => {
              const isLast = index === 3;
              const optimizedUrl = getOptimizedUrl(item.imageUrl);

              return (
                <div
                  key={item._id}
                  onClick={() =>
                    isLast
                      ? navigate("/regional-systems")
                      : navigate(`/wallpaper/${item._id}`)
                  }
                  className="h-60 md:h-60 xl:h-50 relative rounded-2xl overflow-hidden group cursor-pointer shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
                  role="button"
                  aria-label={
                    isLast
                      ? "View all regional system wallpapers"
                      : `Open wallpaper ${item.name}`
                  }
                >
                  {/* IMAGE */}
                  <img
                    src={optimizedUrl}
                    alt={`Genshin Impact regional system wallpaper ${item.name}`}
                    loading="lazy"
                    decoding="async"
                    className={`
                      w-full h-full object-cover transition duration-500
                      ${isLast ? "blur-sm scale-110" : "group-hover:scale-110"}
                    `}
                  />

                  {/* GRADIENT */}
                  <div
                    className={`
                      absolute inset-0 bg-linear-to-t
                      ${
                        isLast
                          ? "from-black/80 via-black/60 to-black/40"
                          : "from-black/80 via-black/30 to-transparent"
                      }
                      opacity-0 group-hover:opacity-100
                      transition duration-300
                    `}
                  />

                  {/* NORMAL CARD */}
                  {!isLast && (
                    <div
                      className="absolute inset-0 flex flex-col justify-end p-4 translate-y-3 group-hover:translate-y-0 transition duration-300"
                    >
                      <h3
                        className="
                          text-lg font-semibold text-white
                          opacity-0 group-hover:opacity-100
                        "
                      >
                        {item.name}
                      </h3>

                      <p
                        className="
                          text-xs text-white/70
                          opacity-0 group-hover:opacity-100
                        "
                      >
                        {item.tribe || `${item.file?.resolution} px`}
                      </p>
                    </div>
                  )}

                  {/* VIEW ALL CARD */}
                  {isLast && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <h3 className="text-lg font-semibold mb-2">
                        View All
                      </h3>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate("/regional-systems");
                        }}
                        className="
                          px-4 py-1.5 text-sm rounded-full
                          bg-white/10 border border-white/20
                          hover:bg-white/20 transition
                        "
                        aria-label="Explore all regional system wallpapers"
                      >
                        <span className="flex items-center gap-1">
                          Explore
                          <ArrowRight size={16} />
                        </span>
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

export default RegionalSystemSection;