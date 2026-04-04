import React from "react";

function Hero() {
  return (
    <div className="w-full px-4 md:px-8 mt-4 md:mt-8 pb-10">
      
      <div className="
        relative w-full h-[250px] md:h-[400px]
        rounded-2xl overflow-hidden
        border border-white/10
        bg-black/40
      ">
        
        {/* 🖼️ BACKGROUND IMAGE */}
        <img
          src="./public/HeroImage.jpg"
          alt="genshin"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* 🌑 DARK OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/10 to-transparent" />

        {/* ✨ CONTENT */}
        <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-10">
          
          {/* 🔥 HEADING */}
          <h1 className="text-2xl md:text-4xl font-semibold text-white leading-tight max-w-xl">
            Explore stunning{" "}
            <span className="text-yellow-400">Genshin Impact</span> wallpapers
          </h1>

          {/* 💬 SUBTEXT */}
          <p className="mt-2 text-sm md:text-base text-white/70 max-w-md">
            Every frame in Genshin feels like art — so I collected the best ones 
            for you to use as wallpapers.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Hero;