import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function WallpaperDetail() {
  const { id } = useParams();
  const [wallpaper, setWallpaper] = useState(null);

  useEffect(() => {
    async function fetchWallpaper() {
      try {
        const res = await fetch(`http://localhost:3000/wallpapers/${id}`);
        const data = await res.json();
        setWallpaper(data);
      } catch (err) {
        console.error(err);
      }
    }

    fetchWallpaper();
  }, [id]);

  if (!wallpaper) {
    return (
      <div className="h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-(--bg) text-(--text) p-4 md:p-10">
  <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10">

    {/* 🖼 IMAGE (70%) */}
    <div className="md:w-[70%] flex items-center justify-center">
      <div className="w-full flex items-center justify-center">
        <img
          src={wallpaper.imageUrl}
          alt={wallpaper.name}
          className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-xl"
        />
      </div>
    </div>

    {/* 📄 DETAILS (30%) */}
    <div className="md:w-[30%] flex flex-col gap-6">

      <h1 className="text-3xl font-bold">
        {wallpaper.name}
      </h1>

      <p className="text-white/60">
        Region: {wallpaper.region || "Unknown"}
      </p>

      <p className="text-white/60">
        Resolution: {wallpaper.resolution || "HD"}
      </p>

      {/* TAGS */}
      <div>
        <p className="text-white/60 mb-2">Tags</p>
        <div className="flex flex-wrap gap-2">
          {(wallpaper.tags || []).map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs rounded-full bg-white/10 border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* ACTIONS */}
      <div className="flex flex-col gap-3 mt-auto">

        {/* 👁 FULL SCREEN */}
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={wallpaper.imageUrl}
          className="bg-white text-black py-2 rounded-lg text-center font-medium hover:bg-gray-200 transition"
        >
          View in full screen
        </a>

        {/* ⬇ DOWNLOAD */}
        <a
          href={wallpaper.imageUrl}
          download
          className="bg-white text-black py-2 rounded-lg text-center font-medium hover:bg-gray-200 transition"
        >
          Download
        </a>

        {/* 🔗 SHARE */}
        <button
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
            alert("Link copied!");
          }}
          className="bg-white/10 py-2 rounded-lg hover:bg-white/20 transition"
        >
          🔗 Share
        </button>

      </div>

    </div>
  </div>
</div>
  );
}

export default WallpaperDetail;