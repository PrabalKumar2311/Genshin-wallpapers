import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function TrendingHero({ wallpapers }) {
  const navigate = useNavigate();

  function getOptimizedUrl(url) {
    return url.replace("/upload/", "/upload/w_800,q_auto,f_auto/");
  }

  const row1 = wallpapers.slice(0, 10);
  const row2 = wallpapers.slice(10, 20);
  const row3 = wallpapers.slice(20, 30);

  const Row = ({ items, reverse = false }) => (
    <div className="overflow-hidden whitespace-nowrap">
      <div className={`flex gap-4 ${reverse ? "marquee-reverse" : "marquee"}`}>
        {[...items, ...items].map((item, i) => (
          <img
            key={i}
            src={getOptimizedUrl(item.imageUrl)}
            alt={`Trending Genshin Impact wallpaper ${item.name || ""}`}
            loading="lazy"
            decoding="async"
            className="h-19 md:h-30 lg:h-28 rounded-xl object-cover brightness-50 hover:brightness-75 transition"
          />
        ))}
      </div>
    </div>
  );

  return (
    <div
      className="px-4 md:px-8 py-10"
      role="region"
      aria-label="Trending wallpapers section"
    >
      {/* 🔥 CARD */}
      <div
        className="relative h-62.5 md:h-90 rounded-2xl overflow-hidden group cursor-pointer shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
        onClick={() => navigate(`/trending`)}
        role="button"
        aria-label="Explore trending wallpapers"
      >
        {/* 🎞 MOVING GRID */}
        <div className="absolute inset-0 flex flex-col justify-center gap-3">
          <Row items={row1} />
          <Row items={row2} reverse />
          <Row items={row3} />
        </div>

        {/* 🌑 DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />

        {/* 🎯 CONTENT */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            Trending Wallpapers
          </h1>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate("/trending");
            }}
            className="
              mt-5 px-4 py-1.5 text-sm text-white rounded-full
              bg-white/10 border border-white/20
              hover:bg-white/20 transition
            "
            aria-label="Explore trending wallpapers"
          >
            <span className="flex items-center gap-1">
              Explore
              <ArrowRight size={16} />
            </span>
          </button>
        </div>

        {/* 🧊 BORDER */}
        <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition" />
      </div>
    </div>
  );
}

export default TrendingHero;