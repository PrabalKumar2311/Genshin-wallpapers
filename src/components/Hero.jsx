import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

function Hero() {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Genshin Impact Wallpapers | HD & 4K Anime Wallpapers</title>
        <meta
          name="description"
          content="Discover stunning Genshin Impact wallpapers in HD and 4K. Handpicked high-quality anime wallpapers optimized for all devices."
        />
        <link rel="canonical" href="https://https://genshinwallpapers.netlify.app/" />
      </Helmet>

      {/* 🔥 YOUR UI — UNCHANGED */}
      <div className="w-full px-4 md:px-8 mt-4 md:mt-8 pb-10">
        <div
          className="
            relative w-full h-[280px] md:h-[420px]
            rounded-3xl overflow-hidden
            border border-white/10
            shadow-xl
          "
        >
          {/* 🖼️ BACKGROUND IMAGE */}
          <img
            src="/HeroImage.jpg"
            alt="Genshin Wallpaper"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover scale-105"
          />

          {/* 🌑 DARK OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10" />

          {/* ✨ LIGHT GLOW */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.08),transparent_60%)]" />

          {/* ✨ CONTENT */}
          <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-12">
            
            {/* 🔥 HEADING (UNCHANGED) */}
            <h1 className="text-3xl md:text-5xl font-semibold text-white leading-tight max-w-2xl">
              Discover stunning{" "}
              <span className="text-yellow-400">Genshin Impact</span> wallpapers
            </h1>

            {/* 💬 SUBTEXT (UNCHANGED) */}
            <p className="mt-3 text-sm md:text-base text-white/70 max-w-lg">
              Handpicked high-quality frames from the world of Teyvat — optimized
              and ready for your screen.
            </p>

            {/* 🚀 BUTTONS (UNCHANGED) */}
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  const el = document.getElementById("versions");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="
                  px-5 py-2.5 rounded-xl
                  bg-yellow-400 text-black text-sm font-medium
                  hover:bg-yellow-300 transition
                  shadow-lg shadow-yellow-400/20
                "
              >
                Explore Now
              </button>

              <button
                onClick={() => navigate(`/trending`)}
                className="
                  px-5 py-2.5 rounded-xl
                  bg-white/10 text-white text-sm font-medium
                  backdrop-blur-md border border-white/10
                  hover:bg-white/20 transition
                "
              >
                Trending
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;