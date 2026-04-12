import SubHeading from "../components/SubHeading";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getLikedWallpapers } from "../utils/likes";
import { HeartOff, Trash2 } from "lucide-react";
import { Helmet } from "react-helmet-async";

function Liked() {
  const [likedWallpapers, setLikedWallpapers] = useState([]);

  // 🔥 INITIAL LOAD
  useEffect(() => {
    setLikedWallpapers(getLikedWallpapers());
  }, []);

  // 🔥 REFRESH ON FOCUS
  useEffect(() => {
    const handleFocus = () => {
      setLikedWallpapers(getLikedWallpapers());
    };

    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  function handleClearAll() {
    localStorage.removeItem("liked_wallpapers");
    setLikedWallpapers([]);
  }

  return (
    <>
      {/* 🔥 SEO (NOINDEX IMPORTANT) */}
      <Helmet>
        <title>Liked Wallpapers | Genshin Wallpapers</title>

        <meta
          name="description"
          content="View and manage your liked Genshin Impact wallpapers including HD and 4K anime backgrounds."
        />

        {/* ❌ DO NOT INDEX */}
        <meta name="robots" content="noindex, nofollow" />

        <link
          rel="canonical"
          href="https://genshinwallpapers.netlify.app/liked"
        />
      </Helmet>

      <div className="px-4 md:px-8 py-10">
        {/* 🔥 HEADING */}
        <div className="flex items-center justify-between mb-6">
          <SubHeading
            heading="Liked Wallpapers"
            color="text-(--text)"
            padding="px-0"
          />
        </div>

        <div className="flex mb-6 justify-end">
          {likedWallpapers.length > 0 && (
            <button
              onClick={handleClearAll}
              className="px-4 py-2 rounded-lg text-sm bg-red-500/20 hover:bg-red-500/30 text-red-400 transition flex items-center gap-2"
            >
              <Trash2 size={16} />
              Clear all
            </button>
          )}
        </div>

        {/* 🔥 GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {likedWallpapers.length === 0 ? (
            <div className="col-span-full flex flex-row items-center justify-center gap-5 text-(--text)/50 py-20">
              <HeartOff size={30} className="opacity-70" />
              <p className="text-(--text)/50">No liked wallpapers yet</p>
            </div>
          ) : (
            likedWallpapers.map((item) => (
              <Link
                to={`/wallpaper/${item._id}`}
                key={item._id}
                className="h-62.5 relative rounded-2xl overflow-hidden group cursor-pointer shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
              >
                <img
                  src={item.imageUrl}
                  alt={`${item.name} Genshin Impact wallpaper ${
                    item.is4K ? "4K" : "HD"
                  }`}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />

                {/* TEXT */}
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="text-lg font-semibold text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition duration-300">
                    {item.name}
                  </h3>

                  <p className="text-xs text-white/70 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition duration-300">
                    {item.file?.resolution}px
                  </p>
                </div>

                {/* BORDER */}
                <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition" />
              </Link>
            ))
          )}
        </div>

        {/* 🔥 Hidden SEO */}
        <p className="hidden">
          Save and manage your favorite Genshin Impact wallpapers including HD
          and 4K anime backgrounds for mobile and desktop devices.
        </p>
      </div>
    </>
  );
}

export default Liked;