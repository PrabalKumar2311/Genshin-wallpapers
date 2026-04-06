import {
  Home,
  Heart,
  Download,
  History,
  Moon,
  Sun,
  Ellipsis,
  Settings,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import SettingsModal from "./SettingsModal";

function Sidebar({ mode, setMode, curatedMode, setCuratedMode }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [openMenu, setOpenMenu] = useState(false);
  const [openSettings, setOpenSettings] = useState(false);
  const menuRef = useRef(null);

  const menu = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Heart, label: "Liked", path: "/liked" },
    { icon: Download, label: "Downloads", path: "/downloads" },
    { icon: History, label: "History", path: "/history" },
  ];

  // 🔥 Close on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenu(false);
      }
    }

    // document.addEventListener("click", handleClickOutside);
    // return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <>
      {/* 🖥 Desktop Sidebar */}
      <div
        className={`hidden md:flex flex-col justify-between w-16 h-screen sticky top-0 bg-(--bg) border-r ${
          mode === "dark" ? "border-white/10" : "border-gray-300"
        } py-4 z-40`}
      >
        <div className="flex flex-col justify-between h-full">
          {/* 🔝 Top */}
          <div className="flex flex-col items-center gap-6">
            <img
              src="/images/Genshin-wall-website-logo.PNG"
              className="w-11 h-11 cursor-pointer"
              onClick={() => navigate("/")}
            />

            <div className="flex flex-col gap-4">
              {menu.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.path;

                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`w-10 h-10 flex items-center justify-center rounded-lg ${
                      active
                        ? "text-yellow-400 bg-white/10"
                        : "text-gray-500 hover:text-yellow-400 hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* 🔽 Bottom */}
          <div className="flex flex-col items-center gap-4">
            {/* 🌙 Theme */}
            <button
              onClick={() => setMode(mode === "light" ? "dark" : "light")}
              className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-yellow-400"
            >
              {mode === "dark" ? <Moon /> : <Sun />}
            </button>

            {/* ⋯ Ellipsis */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setOpenMenu((prev) => !prev)}
                className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-yellow-400"
              >
                <Ellipsis />
              </button>

              {openMenu && (
                <div className="absolute bottom-1 left-14 w-44 bg-(--bg) border border-white/10 rounded-xl shadow-lg p-2 animate-fadeIn">
                  {/* 🖥 Desktop → ONLY Settings */}
                  <button
                    onClick={() => {
                      setOpenMenu(false);
                      setOpenSettings(true);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-500 hover:text-yellow-400 hover:bg-white/5 rounded-lg"
                  >
                    <Settings className="w-5 h-5" />
                    Settings
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 📱 Mobile Bottom Navbar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-(--bg)/60 backdrop-blur-2xl border-t border-white/10 z-50">
        <div className="flex justify-around items-center py-2">
          {menu.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center text-xs ${
                  active ? "text-yellow-400" : "text-gray-500"
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                {item.label}
              </button>
            );
          })}

          {/* ⋯ More */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setOpenMenu((prev) => !prev)}
              className="flex flex-col items-center text-xs text-gray-500 hover:text-yellow-400"
            >
              <Ellipsis className="w-5 h-5 mb-1" />
              More
            </button>

            {openMenu && (
              <div className="absolute bottom-14 right-2 w-44 bg-(--bg) border border-white/10 rounded-xl shadow-lg p-2 animate-fadeIn">
                {/* 📱 Mobile → Theme */}
                <button
                  onClick={() => {
                    setMode(mode === "light" ? "dark" : "light");
                    setOpenMenu(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-500 hover:text-yellow-400 hover:bg-white/5 rounded-lg"
                >
                  {mode === "dark" ? <Moon /> : <Sun />}
                  Toggle Theme
                </button>

                {/* 📱 Mobile → Settings */}
                <button
                  onClick={() => {
                    setOpenMenu(false);
                    setOpenSettings(true);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-500 hover:text-yellow-400 hover:bg-white/5 rounded-lg"
                >
                  <Settings className="w-6 h-6" />
                  Settings
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <SettingsModal
        open={openSettings}
        onClose={() => setOpenSettings(false)}
        mode={mode}
        setMode={setMode}
        curatedMode={curatedMode}
        setCuratedMode={setCuratedMode}
      />
    </>
  );
}

export default Sidebar;