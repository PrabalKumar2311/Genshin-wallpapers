import { motion } from "framer-motion";
import { regions } from "../data";

function Regions({mode}) {

  return (
    <div className="p-6 md:p-10 min-h-screen">

      {/* 🔥 TITLE */}
      <h1 className="text-3xl md:text-4xl font-semibold tracking-wide mb-10">
        Explore Regions ✨
      </h1>

      {/* 🎴 GRID */}
      <div className="grid grid-cols-12 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {regions.map((region, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-xl"
          >

            {/* 🌄 BACKGROUND */}
            <img
              src={region.image}
              alt={region.name}
              className="w-full h-[300px] object-cover transition-transform duration-400 group-hover:scale-110"
            />

            {/* 🌑 CINEMATIC OVERLAY */}
            <div className={`absolute inset-0 ${mode === "dark" ? "bg-gradient-to-t from-black/70 via-black/40 to-transparent" : ""} transition-colors duration-550`} />

            {/* ✨ GLOW BORDER */}
            <div className={`absolute inset-0 rounded-2xl border border-white/10 
              ${mode === "dark" ? "group-hover:border-yellow-400/40" : "group-hover:border-yellow-400"} 
              transition duration-300`} />

            {/* 💫 GOLD LIGHT GLOW */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-90 transition duration-500 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.2),transparent_70%)]" />

            {/* 🌟 CONTENT */}
            <div className="absolute inset-0 flex flex-col items-center justify-center mt-10">

              {/* 🏵️ LOGO */}
              <img
                src={region.logo}
                alt="logo"
                className="w-25 h-25 opacity-90 object-contain mb-3 drop-shadow-[0_0_15px_rgba(255,215,0,0.7)] transition duration-500 group-hover:scale-110"
              />

              {/* 🏷️ NAME */}
              <h2 className="text-white text-2xl tracking-[0.25em] font-semibold uppercase">
                {region.name}
              </h2>

              {/* ✨ UNDERLINE ANIMATION */}
              <div className="mt-2 h-[2px] w-0 bg-yellow-400 group-hover:w-24 transition-all duration-300" />
            </div>

            {/* 🌟 LIGHT SWEEP (GENSHIN STYLE) */}
            

          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Regions;