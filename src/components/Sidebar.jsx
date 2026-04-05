import { Home, Heart, Download, History, Moon, Sun } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

function Sidebar({ mode, setMode }) {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Heart, label: "Liked", path: "/liked" },
    { icon: Download, label: "Downloads", path: "/downloads" },
    { icon: History, label: "History", path: "/history" },
  ];

  // 🔁 Shared desktop sidebar content
  const sidebarContent = (
    <div className="flex flex-col justify-between h-full py-4">
      {/* Top */}
      <div className="flex flex-col items-center gap-6">
        <img
          src="/images/Genshin-wall-website-logo.PNG"
          alt="logo"
          className="w-11 h-11 cursor-pointer"
          onClick={() => navigate("/")}
        />

        <div className="flex flex-col gap-4">
          {menu.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <div key={item.path} className="relative group flex justify-center">
                <button
                  onClick={() => navigate(item.path)}
                  className={`w-10 h-10 flex items-center justify-center rounded-lg transition ${
                    active
                      ? "text-yellow-400 bg-white/10"
                      : "text-gray-500 hover:text-yellow-400 hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </button>

                {/* Tooltip */}
                <div className="hidden md:block pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 px-3 py-1.5 text-xs font-medium tracking-wide rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-(--text) shadow-lg opacity-0 -translate-x-2.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out whitespace-nowrap">
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom: Theme Toggle */}
      <div className="relative group flex justify-center">
        <button
          onClick={() => setMode(mode === "light" ? "dark" : "light")}
          className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-yellow-400 transition"
        >
          {mode === "dark" ? <Moon /> : <Sun />}
        </button>

        <div className="hidden md:block pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 px-3 py-1.5 text-xs font-medium tracking-wide rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-(--text) shadow-lg opacity-0 -translate-x-2.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out whitespace-nowrap">
          {mode === "dark" ? "Dark Mode" : "Light Mode"}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* 🖥 Desktop Sidebar */}
      <div
        className={`hidden md:flex flex-col justify-between w-16 shrink-0 h-screen sticky top-0 bg-(--bg) border-r ${
          mode === "dark" ? "border-white/10" : "border-gray-300"
        } transition-colors duration-500 py-4 z-40`}
      >
        {sidebarContent}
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
                className={`flex flex-col items-center justify-center text-xs transition ${
                  active
                    ? "text-yellow-400"
                    : "text-gray-500 hover:text-yellow-400"
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                {item.label}
              </button>
            );
          })}

          {/* 🌙 Theme Toggle */}
          <button
            onClick={() => setMode(mode === "light" ? "dark" : "light")}
            className="flex flex-col items-center text-xs text-gray-500 hover:text-yellow-400"
          >
            {mode === "dark" ? (
              <Moon className="w-5 h-5 mb-1" />
            ) : (
              <Sun className="w-5 h-5 mb-1" />
            )}
            Theme
          </button>
        </div>
      </div>
    </>
  );
}

export default Sidebar;