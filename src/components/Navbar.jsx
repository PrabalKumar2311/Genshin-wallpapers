import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { X, Search, Menu } from "lucide-react";
import { FaFilter } from "react-icons/fa";

function Navbar({ wallpapers, mode }) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const navItems = useMemo(() => [
  { label: "All", path: "/all" },
  { label: "Trending", path: "/trending" },
  { label: "Characters", path: "/characters" },
  { label: "Scenery", path: "/scenery" },
  { label: "Nations", path: "/regions" },
  { label: "Version Wallpapers", path: "/version" },
  { label: "Regional Systems", path: "/regional-systems" },
  { label: "4K", path: "/4k" },
  { label: "Hangout Memories", path: "/hangout" },

  { label: "Other", path: "/other" },
], []);

  

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
        setSearchExpanded(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  const suggestions = useMemo(() => {
  if (!debouncedQuery) return [];

  const q = debouncedQuery.toLowerCase();

  return wallpapers
    ?.filter((w) => {
      return (
        w.name?.toLowerCase().includes(q) ||
        w.category?.toLowerCase().includes(q) ||
        w.region?.toLowerCase().includes(q) ||
        w.tags?.some((tag) => tag.toLowerCase().includes(q)) ||
        (q.includes("4k") && w.is4K)
      );
    })
    .slice(0, 6);
}, [debouncedQuery, wallpapers]);

  const handleSearch = useCallback(() => {
  if (!query.trim()) return;
  navigate(`/search?q=${query}`);
  setQuery("");
  setIsMenuOpen(false);
  setSearchExpanded(false);
}, [query, navigate]);

  const handleNavClick = useCallback((path) => {
  navigate(path);
  setIsMenuOpen(false);
  setSearchExpanded(false);
}, [navigate]);

  function closeMobileSearch() {
    setQuery("");
    setSearchExpanded(false);
  }

  return (
    <div
      className={`sticky top-0 z-50 bg-(--bg)/60 transition-colors duration-550 backdrop-blur-xl border-b ${
        mode === "dark" ? "border-white/10" : "border-gray-300"
      }`}
    >
      {/* TOP BAR */}
      <div className="flex items-center px-4 md:px-8 py-2 gap-2 md:gap-4">
        {/* LOGO */}
        <h1
          onClick={() => handleNavClick("/")}
          className="cursor-pointer text-2xl font-semibold whitespace-nowrap"
        >
          <span className="text-yellow-400">Genshin</span> Walls
        </h1>

        {/* DESKTOP SEARCH BAR – left side, next to logo */}
        <div className="hidden md:block relative w-80">
          <div className="flex items-center w-2xl bg-(--text)/5 border border-(--text)/10 rounded-full px-4 py-2 focus-within:border-yellow-400/40 transition">
            <Search size={16} className="text-(--text)/50 mr-2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search wallpapers..."
              className="bg-transparent outline-none w-full text-sm placeholder:text-(--text)/50"
            />
            {query && (
              <button onClick={() => setQuery("")}>
                <X size={16} />
              </button>
            )}
          </div>

          {debouncedQuery && suggestions.length > 0 && (
            <div className="absolute top-12 w-full bg-(--bg) border border-(--text)/10 rounded-2xl shadow-2xl overflow-hidden z-50">
              {suggestions.map((item) => (
                <div
                  key={item._id}
                  onClick={() => {
                    navigate(`/wallpaper/${item._id}`);
                    setQuery("");
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center gap-3 p-3 hover:bg-(--text)/5 cursor-pointer transition"
                >
                  <img
                    src={item.imageUrl}
                    className="w-12 h-12 object-cover rounded-lg"
                    alt={item.name}
                  />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{item.name}</span>
                    <span className="text-xs text-(--text)/50">
                      {item.category} • {item.region} {item.is4K && "• 4K"}
                    </span>
                  </div>
                </div>
              ))}
              <div
                onClick={handleSearch}
                className="p-3 text-center text-sm text-yellow-400 hover:bg-(--text)/5 cursor-pointer"
              >
                View all results →
              </div>
            </div>
          )}
        </div>

        {/* MOBILE: Search icon + Filter button (when search not expanded) */}
        {!searchExpanded && (
          <div className="flex items-center gap-2 ml-auto md:hidden">
            <button
              onClick={() => setSearchExpanded(true)}
              className="p-2 rounded-full hover:bg-(--text)/10 transition"
              aria-label="Search"
            >
              <Search size={24} />
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-full hover:bg-(--text)/10 transition"
              aria-label="Menu"
            >
              {isMenuOpen ? <X size={24} /> : <FaFilter size={18} />}
            </button>
          </div>
        )}

        {/* MOBILE: Expanded search bar (full width) */}
        {searchExpanded && (
          <div className="absolute left-0 right-0 top-0 bottom-0 md:hidden bg-(--bg)/95 backdrop-blur-xl flex items-center px-4 gap-2 z-50">
            <div className="relative flex-1">
              <div className="flex items-center bg-(--text)/5 border border-(--text)/10 rounded-full px-4 py-2 focus-within:border-yellow-400/40 transition">
                <Search size={24} className="text-(--text)/50 mr-2" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  placeholder="Search wallpapers..."
                  className="bg-transparent outline-none w-full text-base placeholder:text-(--text)/50"
                  autoFocus
                />
                {query && (
                  <button onClick={() => setQuery("")}>
                    <X size={24} />
                  </button>
                )}
              </div>

              {debouncedQuery && suggestions.length > 0 && (
                <div className="absolute top-12 w-full bg-(--bg) border border-(--text)/10 rounded-2xl shadow-2xl overflow-hidden z-50">
                  {suggestions.map((item) => (
                    <div
                      key={item._id}
                      onClick={() => {
                        navigate(`/wallpaper/${item._id}`);
                        setQuery("");
                        setSearchExpanded(false);
                      }}
                      className="flex items-center gap-3 p-3 hover:bg-(--text)/5 cursor-pointer transition"
                    >
                      <img
                        src={item.imageUrl}
                        className="w-12 h-12 object-cover rounded-lg"
                        alt={item.name}
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-medium">{item.name}</span>
                        <span className="text-xs text-(--text)/50">
                          {item.category} • {item.region} {item.is4K && "• 4K"}
                        </span>
                      </div>
                    </div>
                  ))}
                  <div
                    onClick={handleSearch}
                    className="p-3 text-center text-sm text-yellow-400 hover:bg-(--text)/5 cursor-pointer"
                  >
                    View all results →
                  </div>
                </div>
              )}
            </div>
            <button
              onClick={closeMobileSearch}
              className="px-3 py-2 text-sm text-(--text)/70 hover:text-(--text)"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* DESKTOP NAVIGATION ROW */}
      <div className="hidden md:flex gap-4 px-4 md:px-8 py-2 scrollbar-hide">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`whitespace-nowrap text-sm px-3 py-1 rounded-2xl transition ${
                active
                  ? "bg-yellow-400 text-black"
                  : "bg-(--text)/5 text-(--text) hover:bg-(--text)/10"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* MOBILE EXPANDED MENU (dropdown) */}
      {isMenuOpen && !searchExpanded && (
        <div className="absolute top-full left-4 right-4 mt-2 bg-(--bg)/95 backdrop-blur-xl border border-(--text)/10 rounded-2xl shadow-2xl overflow-hidden z-50 md:hidden">
          <div className="flex flex-col py-1">
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className={`text-left px-4 py-3 text-sm transition-colors ${
                    active
                      ? "bg-yellow-400/10 text-yellow-400 font-medium"
                      : "text-(--text) hover:bg-(--text)/5"
                  }`}
                >
                  <div className="flex flex-row items-center justify-between gap-2">
                    <span className="text-sm font-medium">{item.label}</span>
                    <span className="text-xs text-(--text)/50">Category</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default React.memo(Navbar);