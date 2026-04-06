import SubHeading from "../components/SubHeading";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function All({ wallpapers }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState({});

  // 🔥 DELAYED LOADING (same as your regional section)
  useEffect(() => {
    if (wallpapers && wallpapers.length > 0) {
      const timer = setTimeout(() => setLoading(false), 300);
      return () => clearTimeout(timer);
    }
  }, [wallpapers]);

  function handleLoad(id) {
    setLoaded((prev) => ({ ...prev, [id]: true }));
  }

  // 🔥 Cloudinary optimizer
  function getOptimizedUrl(url) {
    return url.replace("/upload/", "/upload/w_800,q_auto,f_auto/");
  }

  useEffect(() => {
    console.log(`${wallpapers.length} wallpapers found`);
  }, []);

  return (
    <div className="px-4 md:px-8 py-10">
      {/* 🔥 HEADING */}
      <div className="flex items-center justify-between mb-6">
        <SubHeading
          heading="All Wallpapers"
          color="text-(--text)"
          padding="px-0"
        />
      </div>

      {/* 🔥 GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* 🧊 SKELETON */}
        {loading &&
          Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="h-62.5 bg-(--text)/20 animate-pulse rounded-2xl"
            />
          ))}

        {/* 🔥 REAL DATA */}
        {!loading &&
          wallpapers.map((item) => {
            const optimizedUrl = getOptimizedUrl(item.imageUrl);

            return (
              <div
                key={item._id}
                onClick={() => navigate(`/wallpaper/${item._id}`)}
                className="h-62.5 relative rounded-2xl overflow-hidden group cursor-pointer shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
              >
                {/* 🧠 IMAGE */}
                <img
                  src={optimizedUrl}
                  alt={item.name}
                  loading="lazy"
                  onLoad={() => handleLoad(item._id)}
                  className={`
                    w-full h-full object-cover transition duration-500
                    group-hover:scale-110
                    ${loaded[item._id] ? "opacity-100" : "opacity-0"}
                  `}
                />

                {/* 🌑 GRADIENT */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />

                {/* 🎯 CONTENT */}
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="text-lg font-semibold text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition duration-300">
                    {item.name}
                  </h3>

                  <p className="text-xs text-white/70 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition duration-300">
                    {item.file.resolution} px
                  </p>
                </div>

                {/* ✨ BORDER */}
                <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition" />
              </div>
            );
          })}
      </div>
      <p className="py-4 text-(--text)/50 text-center">{`Showing ${wallpapers.length} ${wallpapers.length === 1 ? "wallpaper" : "wallpapers"}`}</p>
    </div>
  );
}

export default All;
