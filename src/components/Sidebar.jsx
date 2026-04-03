import { Home, Heart, Download, History, Moon, Sun } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

function Sidebar({ mode, setMode, sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Heart, label: "Liked", path: "/liked" },
    { icon: Download, label: "Downloads", path: "/downloads" },
    { icon: History, label: "History", path: "/history" },
  ];

  // Shared sidebar content (used by both desktop and mobile versions)
  const sidebarContent = (
    <div className="flex flex-col justify-between h-full py-4">
      {/* Top section */}
      <div className="flex flex-col items-center gap-6">
        <img
          src="/images/Genshin-wall-website-logo.PNG"
          alt="logo"
          className="w-11 h-11 cursor-pointer"
          onClick={() => {
            navigate("/");
            setSidebarOpen(false);
          }}
        />
        <div className="flex flex-col gap-4">
          {menu.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <div key={item.path} className="relative group flex justify-center">
                <button
                  onClick={() => {
                    navigate(item.path);
                    setSidebarOpen(false); // close mobile sidebar after navigation
                  }}
                  className={`w-10 h-10 flex items-center justify-center rounded-lg transition ${
                    active
                      ? "text-yellow-400 bg-white/10"
                      : "text-gray-500 hover:text-yellow-400 hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </button>
                {/* Tooltip (desktop only) */}
                <div className="hidden md:block pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 px-3 py-1.5 text-xs font-medium tracking-wide rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-(--text) shadow-lg opacity-0 -translate-x-2.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out whitespace-nowrap">
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom section: theme toggle */}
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
      {/* Desktop sidebar (always visible on md+) */}
      <div
  className={`hidden md:flex flex-col justify-between w-16 flex-shrink-0 h-screen sticky top-0 bg-(--bg) border-r ${
    mode === "dark" ? "border-white/10" : "border-gray-300"
  } transition-colors duration-550 py-4 z-40`}
>
        {sidebarContent}
      </div>

      {/* Mobile slide-out sidebar + overlay */}
      {sidebarOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
          {/* Sidebar panel */}
          <div
            className={`fixed top-0 left-0 h-full w-64 bg-(--bg) border-r ${
              mode === "dark" ? "border-white/10" : "border-gray-300"
            } shadow-2xl z-50 md:hidden transform transition-transform duration-300 ease-out animate-in slide-in-from-left`}
          >
            {sidebarContent}
          </div>
        </>
      )}
    </>
  );
}

export default Sidebar;