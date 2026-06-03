import { FaLinkedinIn } from "react-icons/fa";
import { regions } from "../data";
import SubHeading from "./SubHeading";
import { Link } from "react-router-dom";

function Regions({ mode, headingText }) {
  return (
    <div
      className="pb-10 px-4 md:px-8"
      role="region"
      aria-label="Genshin Impact regions"
    >
      {headingText ? (
        <>
          <div className="pb-10" />
          <SubHeading heading="Nations" color="text-(--text)" padding="px-0" />
          <div className="pb-6" />
        </>
      ) : (
        ""
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 ">
        {regions.map((region, i) => {
          // Logic added to prevent navigation to Snezhnaya page since it's not implemented yet
          const isComingSoon = region.name.toLowerCase() === "snezhnaya";

          return (
            <Link
              key={i}
              to={isComingSoon ? "#" : `/region/${region.name.toLowerCase()}`}
              onClick={(e) => {
                if (isComingSoon) {
                  e.preventDefault();
                  return;
                }
              }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer 
                       shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
              aria-label={`Explore ${region.name} wallpapers`}
            >
              {/* 🌄 BACKGROUND */}
              <img
                src={region.image}
                alt={`Genshin Impact ${region.name} region wallpaper`}
                loading="lazy"
                decoding="async"
                className={`w-full h-87.5 object-cover transition-transform duration-400 ${
                  !isComingSoon ? "group-hover:scale-110" : ""
                }`}
              />

              {isComingSoon && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-20 ">
                  <span className="text-white px-4 py-2 rounded-full text-4xl font-semibold">
                    Coming Soon
                  </span>
                </div>
              )}

              {/* 🌑 OVERLAY */}
              <div />

              {/* ✨ BORDER */}
              <div
                className={`absolute inset-0 rounded-2xl border border-white/10 
              ${
                !isComingSoon
                  ? mode === "dark"
                    ? "group-hover:border-yellow-400/40"
                    : "group-hover:border-yellow-400"
                  : ""
              }
              transition duration-300`}
              />

              {/* 💫 GLOW */}
              {!isComingSoon && (
                <div className="absolute inset-0 opacity-0 group-hover:opacity-90 transition duration-500 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.2),transparent_70%)]" />
              )}

              {/* 🌟 CONTENT */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                {/* 🏵️ LOGO */}
                <img
                  src={region.logo}
                  alt={`${region.name} logo`}
                  loading="lazy"
                  decoding="async"
                  className={`w-25 h-25 opacity-90 object-contain mb-3 drop-shadow-[0_0_15px_rgba(255,215,0,0.7)] transition duration-500 ${
                    !isComingSoon ? "group-hover:scale-110" : ""
                  }`}
                />

                {/* 🏷️ NAME */}
                <h2
                  style={{ textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}
                  className="text-white text-lg sm:text-xl md:text-2xl tracking-[0.25em] font-bold uppercase"
                >
                  {region.name}
                </h2>

                {/* ✨ UNDERLINE */}
                {!isComingSoon && (
                  <div className="mt-2 h-0.5 w-0 bg-yellow-400 group-hover:w-24 transition-all duration-300" />
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default Regions;
