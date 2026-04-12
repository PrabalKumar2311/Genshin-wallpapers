import { useState, useEffect, useMemo } from "react";
import SubHeading from "../components/SubHeading";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

function Characters({ wallpapers }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (wallpapers && wallpapers.length > 0) {
      setTimeout(() => setLoading(false), 300);
    }
  }, [wallpapers]);

  function getOptimizedUrl(url) {
    return url.replace("/upload/", "/upload/w_800,q_auto,f_auto/");
  }

  const characters = [
    "nefer","jahoda","columbina","kinich","nicole","xiangling","fischl",
    "bennet","amber","jean","ganyu","hutao","eula","kokomi","furina",
    "chiori","xilonen","chasca","mavuika","citlali","varesa","skirk",
    "ineffa","flins","lauma","aino","mualani","varka","neuvillette","columbina"
  ];

  const characterSet = new Set(characters);

  const filteredWallpapers = useMemo(() => {
    return wallpapers
      ?.filter((w) => {
        const name = w.name?.toLowerCase() || "";

        const nameMatch = characters.some((char) =>
          name.includes(char)
        );

        const tagMatch = w.tags?.some((tag) =>
          characterSet.has(tag.toLowerCase())
        );

        const categoryMatch =
          w.category?.toLowerCase() === "character";

        return nameMatch || tagMatch || categoryMatch;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [wallpapers]);

  return (
    <>
      {/* 🔥 SEO */}
      <Helmet>
        <title>
          Genshin Impact Character Wallpapers HD & 4K Download
        </title>

        <meta
          name="description"
          content="Download Genshin Impact character wallpapers in HD and 4K. Explore wallpapers of Raiden Shogun, Furina, Neuvillette, Hutao and more."
        />

        <link
          rel="canonical"
          href="https://genshinwallpapers.netlify.app/characters"
        />

        {/* OG */}
        <meta
          property="og:title"
          content="Genshin Character Wallpapers"
        />
        <meta
          property="og:description"
          content="Explore Genshin Impact character wallpapers in HD and 4K."
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <div className="px-4 md:px-8 py-10">
        {/* 🔥 HEADING */}
        <div className="flex items-center justify-between mb-6">
          <SubHeading
            heading="Characters"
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
                className="h-60 rounded-2xl bg-(--text)/20 animate-pulse"
              ></div>
            ))}

          {/* 🔥 REAL DATA */}
          {!loading &&
            filteredWallpapers.map((item) => {
              const optimizedUrl = getOptimizedUrl(item.imageUrl);

              return (
                <Link
                  key={item._id}
                  to={`/wallpaper/${item._id}`}
                  className="h-62.5 relative rounded-2xl overflow-hidden group cursor-pointer shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
                >
                  {/* IMAGE */}
                  <img
                    src={optimizedUrl}
                    alt={`${item.name} Genshin Impact character wallpaper ${
                      item.is4K ? "4K" : "HD"
                    }`}
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  {/* 🌑 GRADIENT */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />

                  {/* 🎯 CONTENT */}
                  <div className="absolute inset-0 flex flex-col justify-end p-4">
                    <h3 className="text-lg font-semibold text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition duration-300">
                      {item.name}
                    </h3>

                    <p className="text-xs text-white/70 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition duration-300">
                      {item.file?.resolution}
                    </p>
                  </div>

                  {/* HOVER BORDER */}
                  <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition" />
                </Link>
              );
            })}
        </div>

        {/* 🔥 HIDDEN SEO TEXT */}
        <p className="hidden">
          Browse Genshin Impact character wallpapers including Raiden Shogun,
          Furina, Neuvillette, Hutao, Ganyu, and more. Download high-quality 4K
          and HD anime wallpapers for mobile and desktop.
        </p>
      </div>
    </>
  );
}

export default Characters;