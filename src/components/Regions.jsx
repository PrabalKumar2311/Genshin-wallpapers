import { FaLinkedinIn } from "react-icons/fa";
import { regions } from "../data";
import SubHeading from "./SubHeading";
import { Link } from "react-router-dom";

function Regions({ mode, headingText }) {

  return (
    <div className="pb-10 px-4 md:px-8" role="region" aria-label="Genshin Impact regions">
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
        {regions.map((region, i) => (
          <Link
            key={i}
            to={`/region/${region.name.toLowerCase()}`}
            onClick={() => {
              console.log(region.name);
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
              className="w-full h-87.5 object-cover transition-transform duration-400 group-hover:scale-110"
            />

            {/* 🌑 OVERLAY */}
            <div />

            {/* ✨ BORDER */}
            <div
              className={`absolute inset-0 rounded-2xl border border-white/10 
              ${mode === "dark" ? "group-hover:border-yellow-400/40" : "group-hover:border-yellow-400"} 
              transition duration-300`}
            />

            {/* 💫 GLOW */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-90 transition duration-500 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.2),transparent_70%)]" />

            {/* 🌟 CONTENT */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              
              {/* 🏵️ LOGO */}
              <img
                src={region.logo}
                alt={`${region.name} logo`}
                loading="lazy"
                decoding="async"
                className="w-25 h-25 opacity-90 object-contain mb-3 drop-shadow-[0_0_15px_rgba(255,215,0,0.7)] transition duration-500 group-hover:scale-110"
              />

              {/* 🏷️ NAME */}
              <h2
                style={{ textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}
                className="text-white text-lg sm:text-xl md:text-2xl tracking-[0.25em] font-bold uppercase"
              >
                {region.name}
              </h2>

              {/* ✨ UNDERLINE */}
              <div className="mt-2 h-0.5 w-0 bg-yellow-400 group-hover:w-24 transition-all duration-300" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Regions;