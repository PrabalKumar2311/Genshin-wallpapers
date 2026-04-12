import SubHeading from "../components/SubHeading";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  getDownloads,
  removeDownload,
  clearDownloads,
} from "../utils/downloads";
import { Trash2, Download } from "lucide-react";
import { Helmet } from "react-helmet-async";

function Downloads() {
  const [downloads, setDownloads] = useState([]);

  useEffect(() => {
    setDownloads(getDownloads());
  }, []);

  useEffect(() => {
    const handleFocus = () => {
      setDownloads(getDownloads());
    };
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  const handleRemove = (entryId, e) => {
    e.stopPropagation();
    const updated = removeDownload(entryId);
    setDownloads(updated);
  };

  const handleClearAll = () => {
    clearDownloads();
    setDownloads([]);
  };

  return (
    <>
      {/* 🔥 SEO (NOINDEX IMPORTANT) */}
      <Helmet>
        <title>Download History | Genshin Wallpapers</title>

        <meta
          name="description"
          content="View and manage your downloaded Genshin Impact wallpapers."
        />

        {/* ❌ DO NOT INDEX THIS PAGE */}
        <meta name="robots" content="noindex, nofollow" />

        <link
          rel="canonical"
          href="https://genshinwallpapers.netlify.app/downloads"
        />
      </Helmet>

      <div className="px-4 md:px-8 py-10">
        <div className="flex items-center justify-between mb-6">
          <SubHeading
            heading="Download History"
            color="text-(--text)"
            padding="px-0"
          />
        </div>

        <div className="flex mb-6 justify-end">
          {downloads.length > 0 && (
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
          {downloads.length === 0 ? (
            <div className="col-span-full flex flex-row items-center justify-center gap-5 text-(--text)/50 py-20">
              <Download size={30} className="opacity-70" />
              <p className="text-(--text)/50">No downloads yet</p>
            </div>
          ) : (
            downloads.map((entry) => (
              <Link
                to={`/wallpaper/${entry._id}`}
                key={entry.id}
                className="h-62.5 relative rounded-2xl overflow-hidden group cursor-pointer shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
              >
                <img
                  src={entry.imageUrl}
                  alt={`${entry.name} Genshin wallpaper ${entry.resolution}`}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />

                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="text-lg font-semibold text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition duration-300">
                    {entry.name}
                  </h3>

                  <div className="flex items-center justify-between mt-1">
                    <p className="text-xs text-white/70 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition duration-300">
                      {entry.resolution} •{" "}
                      {new Date(entry.downloadedAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition" />
              </Link>
            ))
          )}
        </div>

        {/* 🔥 Hidden SEO (light only, since noindex anyway) */}
        <p className="hidden">
          Manage your downloaded Genshin Impact wallpapers including HD and 4K
          anime backgrounds for mobile and desktop.
        </p>
      </div>
    </>
  );
}

export default Downloads;