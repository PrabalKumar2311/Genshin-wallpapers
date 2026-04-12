import SubHeading from "../components/SubHeading";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getViewHistory, removeView, clearViewHistory } from "../utils/history";
import { Trash2, EyeOff } from "lucide-react";
import { Helmet } from "react-helmet-async";

function ViewHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(getViewHistory());
  }, []);

  useEffect(() => {
    const handleFocus = () => {
      setHistory(getViewHistory());
    };
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  const handleRemove = (entryId, e) => {
    e.stopPropagation();
    const updated = removeView(entryId);
    setHistory(updated);
  };

  const handleClearAll = () => {
    clearViewHistory();
    setHistory([]);
  };

  return (
    <>
      {/* 🔥 SEO (NOINDEX IMPORTANT) */}
      <Helmet>
        <title>Recently Viewed Wallpapers | Genshin Wallpapers</title>

        <meta
          name="description"
          content="View your recently viewed Genshin Impact wallpapers and revisit your favorite anime backgrounds."
        />

        {/* ❌ DO NOT INDEX */}
        <meta name="robots" content="noindex, nofollow" />

        <link
          rel="canonical"
          href="https://genshinwallpapers.netlify.app/history"
        />
      </Helmet>

      <div className="px-4 md:px-8 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <SubHeading
            heading="Recently Viewed"
            color="text-(--text)"
            padding="px-0"
          />
        </div>

        <div className="flex mb-6 justify-end">
          {history.length > 0 && (
            <button
              onClick={handleClearAll}
              className="px-4 py-2 rounded-lg text-sm bg-red-500/20 hover:bg-red-500/30 text-red-400 transition flex items-center gap-2"
            >
              <Trash2 size={16} />
              Clear all
            </button>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {history.length === 0 ? (
            <div className="col-span-full flex flex-row items-center justify-center gap-5 text-(--text)/50 py-20">
              <EyeOff size={30} className="opacity-70" />
              <p className="text-(--text)/50">No viewed wallpapers yet</p>
            </div>
          ) : (
            history.slice(0, 40).map((entry) => (
              <Link
                to={`/wallpaper/${entry._id}`}
                key={entry.id}
                className="h-62.5 relative rounded-2xl overflow-hidden group cursor-pointer shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
              >
                <img
                  src={entry.imageUrl}
                  alt={`${entry.name} Genshin Impact wallpaper`}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="text-lg font-semibold text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition duration-300">
                    {entry.name}
                  </h3>

                  <div className="flex items-center justify-between mt-1">
                    <p className="text-xs text-white/70 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition duration-300">
                      Viewed: {new Date(entry.viewedAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Border */}
                <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition" />
              </Link>
            ))
          )}
        </div>

        {/* 🔥 Hidden SEO */}
        <p className="hidden">
          Recently viewed Genshin Impact wallpapers including anime characters,
          HD and 4K backgrounds for mobile and desktop.
        </p>
      </div>
    </>
  );
}

export default ViewHistory;