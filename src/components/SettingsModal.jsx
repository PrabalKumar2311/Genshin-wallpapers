import { useEffect } from "react";
import { X } from "lucide-react";

function SettingsModal({
  open,
  onClose,
  mode,
  setMode,
  curatedMode,
  setCuratedMode,
}) {
  // ESC close
  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  // Disable scroll
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center">

      {/* Overlay */}
      <div
        className="absolute inset-0 bg-(black)/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="relative w-[90%] max-w-md bg-(--bg) md:bg-(--bg) border border-white/10 rounded-2xl p-6 shadow-xl animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-white"
        >
          <X />
        </button>

        <h2 className="text-lg font-semibold mb-4">Settings</h2>

        <div className="flex flex-col gap-4">

          {/* Theme */}
          <button
            onClick={() => setMode(mode === "light" ? "dark" : "light")}
            className="flex justify-between px-4 py-3 bg-(--text)/10 rounded-xl"
          >
            <span>Theme</span>
            <span className="text-yellow-400">{mode === "dark" ? "Dark" : "Light"}</span>
          </button>

          {/* 🧠 Curated Mode */}
          <div className="flex flex-col gap-1">
  <button
    onClick={() => setCuratedMode(!curatedMode)}
    className="flex justify-between px-4 py-3 bg-(--text)/10 rounded-xl"
  >
    <span>Curated Mode</span>
    <span className="text-yellow-400">
      {curatedMode ? "Off" : "On"}
    </span>
  </button>

  {/* subtle description */}
  <p className="text-xs text-gray-400 px-1 leading-relaxed">
    Hides wallpapers marked as sensitive when turned On.
  </p>
</div>

        </div>
      </div>
    </div>
  );
}

export default SettingsModal;