// pages/Downloads.js
import SubHeading from "../components/SubHeading";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  getDownloads,
  removeDownload,
  clearDownloads,
} from "../utils/downloads";
import { Trash2, Download } from "lucide-react";

function Downloads() {
  const navigate = useNavigate();
  const [downloads, setDownloads] = useState([]);

  // Load downloads on mount and when window gets focus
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
    e.stopPropagation(); // prevent navigating to wallpaper detail
    const updated = removeDownload(entryId);
    setDownloads(updated);
  };

  const handleClearAll = () => {
    clearDownloads();
    setDownloads([]);
  };

  return (
    <div className="px-4 md:px-8 py-10">
      {/* Header with clear button */}

      <SubHeading
        heading="Download History"
        color="text-(--text)"
        padding="px-0"
      />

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

      {/* Grid of downloads */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {downloads.length === 0 ? (
          <div className="col-span-full flex flex-row items-center justify-center gap-5 text-white/40 py-20">
            <Download size={30} className="opacity-70" />
            <p>No downloads yet</p>
          </div>
        ) : (
          downloads.map((entry) => (
            <div
              onClick={() => navigate(`/wallpaper/${entry._id}`)}
              key={entry.id}
              className="h-[250px] relative rounded-2xl overflow-hidden group cursor-pointer"
            >
              <img
                src={entry.imageUrl}
                alt={entry.name}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />

              {/* Text & remove button */}
              <div className="absolute inset-0 flex flex-col justify-end p-4">
                <h3 className="text-lg font-semibold text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition duration-300">
                  {entry.name}
                </h3>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs text-white/70 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition duration-300">
                    {entry.resolution} •{" "}
                    {new Date(entry.downloadedAt).toLocaleString()}
                  </p>
                  <button
                    onClick={(e) => handleRemove(entry.id, e)}
                    className="opacity-0 group-hover:opacity-100 transition bg-black/60 p-1 rounded-full hover:bg-red-500"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              {/* Border effect */}
              <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition" />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Downloads;
