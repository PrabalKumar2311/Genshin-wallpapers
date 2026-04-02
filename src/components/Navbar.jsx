import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Navbar({ onSearch, mode }) {
  const [query, setQuery] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: "Trending", path: "/trending" },
    { label: "4K", path: "/4k" },
    { label: "Regions", path: "/regions" },
    { label: "Version Wallpapers", path: "/version" },
    { label: "Regional Systems", path: "/regional-systems" },
  ];

  return (
    <div className={`sticky top-0 z-50 bg-(--bg)/70 backdrop-blur-lg border-b ${mode === "dark" ? "border-white/10" : "border-gray-300"} transition-colors duration-550`}>
      
      <div className="flex items-center justify-between px-4 md:px-10 py-1.5">

        {/* 🔥 LEFT: LOGO */}
        <h1
          onClick={() => navigate("/")}
          className="text-lg md:text-xl font-semibold tracking-wide text-(--text) cursor-pointer"
        >
          <span className="text-yellow-400">Genshin</span> Walls
        </h1>

        {/* 🎯 CENTER NAV */}
        <div className="hidden md:flex items-center gap-6 text-sm">
          {navItems.map((item) => {
            const active = location.pathname === item.path;

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`transition ${
                  active
                    ? "text-yellow-400"
                    : "text-(--text) hover:text-yellow-400"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* 🔍 RIGHT */}
        <div className="flex items-center gap-3">

          {/* Search */}
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              onSearch && onSearch(e.target.value);
            }}
            placeholder="Search..."
            className="
              hidden md:block
              bg-(--text)/5 border border-(--text)/10
              px-4 py-2 rounded-full text-sm text-(--text)
              placeholder-(--text)/40
              outline-none
              transition-all duration-300
              focus:border-yellow-400/40
              focus:bg-(--text)/10
              w-[180px] focus:w-[220px]
            "
          />

          {/* Filter */}
          <button
            className="
              px-3 py-2 rounded-full 
              bg-(--text)/5 border border-(--text)/10
              text-(--text)/70 text-sm
              hover:border-yellow-400/40
              hover:text-yellow-400
              transition
            "
          >
            ⚙️
          </button>

        </div>
      </div>

      {/* ✨ bottom highlight */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-yellow-400/20 to-transparent" />
    </div>
  );
}

export default Navbar;