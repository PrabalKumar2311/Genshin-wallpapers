import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { X, Search } from "lucide-react";

function Navbar({ wallpapers, mode }) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: "Trending", path: "/trending" },
    { label: "4K", path: "/4k" },
    { label: "Scenery", path: "/scenery" },
    { label: "Characters", path: "/characters" },
    { label: "Regions", path: "/regions" },
    { label: "Version Wallpapers", path: "/version" },
    { label: "Regional Systems", path: "/regional-systems" },
  ];

  // 🔥 DEBOUNCE
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // 🔍 SEARCH LOGIC (includes is4K)
  const suggestions = wallpapers
    ?.filter((w) => {
      const q = debouncedQuery.toLowerCase();

      return (
        w.name?.toLowerCase().includes(q) ||
        w.category?.toLowerCase().includes(q) ||
        w.region?.toLowerCase().includes(q) ||
        w.tags?.some((tag) => tag.toLowerCase().includes(q)) ||
        (q.includes("4k") && w.is4K)
      );
    })
    .slice(0, 6);

  function handleSearch() {
    if (!query.trim()) return;
    navigate(`/search?q=${query}`);
    setQuery("");
  }

  return (
    <div className={`sticky top-0 z-50 bg-(--bg)/80 backdrop-blur-xl border-b ${mode === "dark" ? "border-white/10" : "border-gray-300"}`}>

      {/* 🔝 TOP BAR */}
      <div className="flex items-center justify-between px-4 md:px-10 py-2 gap-4">

        {/* LOGO */}
        <h1
          onClick={() => navigate("/")}
          className="cursor-pointer text-lg font-semibold whitespace-nowrap"
        >
          <span className="text-yellow-400">Genshin</span> Walls
        </h1>

        {/* 🔍 SEARCH BAR */}
        <div className="relative flex-1 max-w-md">

          <div className="flex items-center bg-(--text)/5 border border-(--text)/10 rounded-full px-4 py-2 focus-within:border-yellow-400/40 transition">

            <Search size={16} className="text-(--text)/50 mr-2" />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search wallpapers..."
              className="bg-transparent outline-none w-full text-sm"
            />

            {/* CLEAR */}
            {query && (
              <button onClick={() => setQuery("")}>
                <X size={16} />
              </button>
            )}
          </div>

          {/* 🔥 PROFESSIONAL SUGGESTIONS */}
          {debouncedQuery && suggestions.length > 0 && (
            <div className="absolute top-12 w-full bg-(--bg) border border-(--text)/10 rounded-2xl shadow-2xl overflow-hidden z-50">

              {suggestions.map((item) => (
                <div
                  key={item._id}
                  onClick={() => {
                    navigate(`/wallpaper/${item._id}`);
                    setQuery("");
                  }}
                  className="flex items-center gap-3 p-3 hover:bg-(--text)/5 cursor-pointer transition"
                >
                  {/* IMAGE */}
                  <img
                    src={item.imageUrl}
                    className="w-12 h-12 object-cover rounded-lg"
                  />

                  {/* INFO */}
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">
                      {item.name}
                    </span>
                    <span className="text-xs text-(--text)/50">
                      {item.category} • {item.region} {item.is4K && "• 4K"}
                    </span>
                  </div>
                </div>
              ))}

              {/* VIEW ALL */}
              <div
                onClick={handleSearch}
                className="p-3 text-center text-sm text-yellow-400 hover:bg-(--text)/5 cursor-pointer"
              >
                View all results →
              </div>

            </div>
          )}

        </div>
      </div>

      {/* 🔥 SCROLLABLE NAV (MOBILE FRIENDLY) */}
      <div className="flex gap-4 overflow-x-auto px-4 md:px-10 py-2 scrollbar-hide">

        {navItems.map((item) => {
          const active = location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`
                whitespace-nowrap text-sm px-3 py-1 rounded-full
                ${active
                  ? "bg-yellow-400 text-black"
                  : "bg-(--text)/5 text-(--text) hover:bg-(--text)/10"}
              `}
            >
              {item.label}
            </button>
          );
        })}

      </div>

    </div>
  );
}

export default Navbar;