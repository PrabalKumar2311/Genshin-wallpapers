import { useParams } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import SubHeading from "../components/Heading";
import { ArrowDownToLine, Link, Check, Expand } from "lucide-react";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { isLiked, toggleLike } from "../utils/likes";
import { addDownload } from "../utils/downloads";
import { addView } from "../utils/history";
import { Helmet } from "react-helmet-async";

import Masonry from "../components/Masonry";

function WallpaperDetail({ wallpapers }) {
  const { id } = useParams();

  const [wallpaper, setWallpaper] = useState(null);
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);

  const { slug } = useParams();
  wallpapers.find((w) => w.slug === slug);

  const relatedWallpapers = useMemo(() => {
    if (!wallpaper || !wallpapers) return [];

    const currentTags = (wallpaper.tags || []).map((tag) =>
      tag.toLowerCase().trim(),
    );

    return wallpapers
      .map((w) => {
        if (w._id === wallpaper._id) return null;

        const tags = (w.tags || []).map((tag) => tag.toLowerCase().trim());

        const matchCount = tags.filter((tag) =>
          currentTags.includes(tag),
        ).length;

        return { ...w, matchCount };
      })
      .filter((w) => w && w.matchCount > 0)
      .sort((a, b) => b.matchCount - a.matchCount)
      .slice(0, 20);
  }, [wallpaper, wallpapers]);

  const [viewport, setViewport] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // 🔥 LIKE STATUS
  useEffect(() => {
    if (id) setLiked(isLiked(id));
  }, [id]);

  function handleLike() {
    if (!wallpaper) return;

    const updated = toggleLike({
      _id: String(wallpaper._id),
      imageUrl: wallpaper.imageUrl,
      name: wallpaper.name,
      resolution: wallpaper.resolution,
      file: wallpaper.file,
    });

    setLiked(updated.some((item) => item._id === String(wallpaper._id)));
  }

  const API = import.meta.env.VITE_BACKEND_URL;

  // 🔥 FETCH
  useEffect(() => {
    async function fetchWallpaper() {
      try {
        const res = await fetch(`${API}/wallpapers/${id}`);
        // https://genshin-wallpaper-backend.onrender.com
        // http://localhost:3000
        const data = await res.json();
        setWallpaper(data);
        // 📌 Add to view history
        addView(data);
      } catch (err) {
        console.error(err);
      }
    }
    fetchWallpaper();
  }, [id]);

  // 🔥 SHARE
  function handleShare() {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  // 🔥 VIEWPORT TRACK
  useEffect(() => {
    const handleResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 🔥 DOWNLOAD ORIGINAL
  async function handleDownload(url, filename = "wallpaper.jpg") {
    try {
      const res = await fetch(url);
      const blob = await res.blob();

      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = filename;

      document.body.appendChild(link);
      link.click();
      link.remove();

      // 📥 Add to download history
      addDownload(wallpaper, {
        resolution: wallpaper.resolution || "Original",
        type: "original",
      });
    } catch (err) {
      console.error("Download failed", err);
    }
  }

  // 🔥 RESIZE DOWNLOAD
  function resizeAndDownload(url, targetWidth, targetHeight) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = url;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = targetWidth;
      canvas.height = targetHeight;

      const ctx = canvas.getContext("2d");

      const scale = Math.max(
        targetWidth / img.width,
        targetHeight / img.height,
      );

      const scaledWidth = img.width * scale;
      const scaledHeight = img.height * scale;

      const x = (targetWidth - scaledWidth) / 2;
      const y = (targetHeight - scaledHeight) / 2;

      ctx.drawImage(img, x, y, scaledWidth, scaledHeight);

      canvas.toBlob(
        (blob) => {
          const link = document.createElement("a");

          link.href = URL.createObjectURL(blob);
          link.download = `wallpaper-${targetWidth}x${targetHeight}.jpg`;

          link.click();
        },
        "image/jpeg",
        0.95,
      );
    };
  }

  if (!wallpaper) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-8 h-8 border-[3px] border-zinc-300 border-t-zinc-900 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        {/* 🏷️ TITLE */}
        <title>
          {wallpaper.name} Wallpaper {wallpaper.is4K ? "4K" : "HD"} Download
        </title>

        {/* 📄 META DESCRIPTION */}
        <meta
          name="description"
          content={`Download ${wallpaper.name} wallpaper in ${
            wallpaper.is4K ? "4K" : "HD"
          } quality. Free high-resolution ${
            wallpaper.region || ""
          } Genshin Impact wallpaper for mobile and desktop.`}
        />

        {/* 🔗 CANONICAL */}
        <link
          rel="canonical"
          href={`https://genshinwallpapers.netlify.app/wallpaper/${wallpaper._id}`}
        />

        {/* 📱 OPEN GRAPH */}
        <meta property="og:title" content={`${wallpaper.name} Wallpaper`} />
        <meta
          property="og:description"
          content={`Download ${wallpaper.name} wallpaper in HD and 4K.`}
        />
        <meta property="og:image" content={wallpaper.imageUrl} />
        <meta
          property="og:url"
          content={`https://genshinwallpapers.netlify.app/wallpaper/${wallpaper._id}`}
        />

        {/* 🐦 TWITTER */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${wallpaper.name} Wallpaper`} />
        <meta
          name="twitter:description"
          content={`Download ${wallpaper.name} wallpaper in HD and 4K.`}
        />
        <meta name="twitter:image" content={wallpaper.imageUrl} />

        {/* 🔥 STRUCTURED DATA */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ImageObject",
            name: wallpaper.name,
            contentUrl: wallpaper.imageUrl,
            description: `${wallpaper.name} wallpaper in ${
              wallpaper.is4K ? "4K" : "HD"
            }`,
          })}
        </script>
      </Helmet>

      <div className="bg-(--bg) text-(--text) px-4 md:px-6 py-6">
        {/* 🔥 TOP SECTION */}
        <div className="w-full flex flex-col lg:flex-row gap-8">
          {/* 🖼 IMAGE */}
          <div className="w-full lg:w-[80%] flex flex-col items-center">
            <div className="relative w-full flex items-center justify-center group">
              <img
                src={wallpaper.imageUrl}
                alt={`${wallpaper.name} wallpaper ${
                  wallpaper.is4K ? "4K" : "HD"
                }`}
                className="max-w-full max-h-[80vh] object-contain rounded-2xl transition duration-300 group-hover:scale-[1.01] shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
              />
            </div>
          </div>

          {/* 📄 DETAILS */}
          <div className="w-full lg:w-[20%] flex flex-col gap-8">
            {/* TITLE */}
            <div>
              <h1 className="text-3xl font-bold tracking-wide">
                {wallpaper.name}
              </h1>
              <p className="text-(--text)/50 text-sm mt-1">
                {(
                  wallpaper.tribe ||
                  wallpaper.category ||
                  "Unknown"
                ).toUpperCase()}
              </p>
            </div>

            {/* INFO GRID */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-(--text)/10 p-3 rounded-xl">
                <p className="text-(--text)/50">Region</p>
                <p className="font-medium">{wallpaper.region || "Unknown"}</p>
              </div>

              <div className="bg-(--text)/10 p-3 rounded-xl">
                <p className="text-(--text)/50">Resolution</p>
                <p className="font-medium">
                  {wallpaper.is4K ? "4K" : wallpaper.resolution || "HD"}
                </p>
              </div>

              <div className="bg-(--text)/10 p-3 rounded-xl">
                <p className="text-(--text)/50">File Size</p>
                <p className="font-medium">
                  {wallpaper.file?.size
                    ? `${wallpaper.file.size} MB`
                    : "Unknown"}
                </p>
              </div>

              <div className="bg-(--text)/10 p-3 rounded-xl">
                <p className="text-(--text)/50">Added</p>
                <p className="font-medium">
                  {new Date(wallpaper.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* 🏷 TAGS */}
            <div>
              <div className="flex flex-wrap gap-2">
                {(wallpaper.tags || []).map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs rounded-full bg-(--text)/10 border border-white/10 hover:bg-white/20 transition"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* ⚡ ACTIONS */}
            <div className="flex flex-col gap-4">
              {/* VIEW */}
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={wallpaper.imageUrl}
                className="group py-3 rounded-xl font-medium 
              bg-(--bg)
              border border-gray-300
              text-(--text)
              hover:bg-black/5 dark:hover:bg-white/5
              transition-all duration-300 active:scale-[0.97]"
              >
                <span className="flex items-center justify-center gap-2">
                  <Expand size={20} />
                  View Fullscreen
                </span>
              </a>

              {/* LIKE */}
              <button
                onClick={handleLike}
                className="group py-3 rounded-xl font-medium 
              bg-(--bg)
              border border-gray-300
              text-(--text)
              hover:bg-black/5 dark:hover:bg-white/5
              transition-all duration-300 active:scale-[0.97]"
              >
                <span className="flex items-center justify-center gap-2">
                  {liked ? (
                    <FaHeart className="text-red-500 scale-110" />
                  ) : (
                    <FaRegHeart />
                  )}
                  {liked ? "Added to Favourites" : "Add to Favourites"}
                </span>
              </button>

              {/* DOWNLOAD ORIGINAL */}
              <button
                onClick={() =>
                  handleDownload(wallpaper.imageUrl, wallpaper.name)
                }
                className="group py-3 rounded-xl font-medium 
              bg-(--text) text-(--bg)
              transition-all duration-300 
              hover:opacity-90 active:scale-[0.97]
              flex items-center justify-center gap-2"
              >
                <ArrowDownToLine size={20} />
                Download Original
              </button>

              {/* SHARE */}
              <button
                onClick={handleShare}
                className="group py-3 rounded-xl font-medium 
              bg-(--bg)
              border border-gray-300
              text-(--text)
              hover:bg-black/5 dark:hover:bg-white/5
              transition-all duration-300 active:scale-[0.97]"
              >
                <span className="flex items-center justify-center gap-2">
                  {copied ? <Check size={20} /> : <Link size={20} />}
                  {copied ? "Copied" : "Share Link"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 🔽 DOWNLOAD OPTIONS (FULL WIDTH BELOW EVERYTHING) */}
        <div className="mt-4 w-full flex flex-col items-center">
          {/* 🔥 HEADER */}
          <div className="text-center max-w-xl">
            <p className="text-sm text-white/50 mt-1">Choose a resolution</p>
          </div>

          {/* 🔽 DOWNLOAD OPTIONS */}
          <div
            className="flex flex-wrap gap-3 justify-center 
          p-4 rounded-2xl w-full max-w-3xl"
          >
            <button
              onClick={() => resizeAndDownload(wallpaper.imageUrl, 1920, 1080)}
              className="px-4 py-2 rounded-lg bg-(--text)/10 hover:bg-(--text)/20 text-sm transition"
            >
              FHD (1920 × 1080)
            </button>

            <button
              onClick={() => resizeAndDownload(wallpaper.imageUrl, 3840, 2160)}
              className="px-4 py-2 rounded-lg bg-(--text)/10 hover:bg-(--text)/20 text-sm transition"
            >
              4K (3840 × 2160)
            </button>

            {/* 📱 MOBILE */}
            <button
              onClick={() => resizeAndDownload(wallpaper.imageUrl, 1080, 1920)}
              className="px-4 py-2 rounded-lg bg-(--text)/10 hover:bg-(--text)/20 text-sm transition"
            >
              Mobile (1080 × 1920)
            </button>

            <button
              onClick={() => resizeAndDownload(wallpaper.imageUrl, 1440, 3200)}
              className="px-4 py-2 rounded-lg bg-(--text)/10 hover:bg-(--text)/20 text-sm transition"
            >
              Mobile (1440 × 3200)
            </button>

            <button
              onClick={() =>
                resizeAndDownload(
                  wallpaper.imageUrl,
                  viewport.width,
                  viewport.height,
                )
              }
              className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-sm text-white font-medium transition"
            >
              For your screen ({viewport.width}×{viewport.height})
            </button>
          </div>
        </div>

        <SubHeading heading="Related Wallpapers" color="text-(--text)" />

        {relatedWallpapers.length > 0 ? (
          <Masonry images={relatedWallpapers} withPadding={false} />
        ) : (
          <p className="text-center text-(--text)/50 mt-4">
            No related wallpapers found
          </p>
        )}
      </div>

      <p className="hidden">
        Download {wallpaper.name} wallpaper in {wallpaper.is4K ? "4K" : "HD"}{" "}
        resolution. Explore Genshin Impact {wallpaper.region} wallpapers,
        characters, and high-quality anime backgrounds optimized for mobile and
        desktop screens.
      </p>
    </>
  );
}

export default WallpaperDetail;
