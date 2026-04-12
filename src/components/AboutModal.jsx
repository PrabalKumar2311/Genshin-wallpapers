import { X, Info } from "lucide-react";

function AboutModal({ open, onClose, mode }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      
      {/* 🔥 Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* 🧠 Modal */}
      <div
        className={`relative w-[90%] max-w-md rounded-2xl p-6 shadow-xl border ${
          mode === "dark" ? "border-white/10" : "border-gray-300"
        } bg-(--bg) animate-fadeIn`}
      >
        {/* 🔝 Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-yellow-400">
            <Info className="w-5 h-5" />
            <h2 className="text-lg font-semibold">About</h2>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <X />
          </button>
        </div>

        {/* 📄 Content */}
        <div className="text-sm text-gray-400 space-y-3 leading-relaxed">
          <p>
            A fan-made Genshin Impact wallpaper platform for discovering and
            downloading high-quality curated wallpapers.
          </p>

          <p>
            All images belong to their respective artists and HoYoverse. This
            project does not claim ownership of any content.
          </p>

          <p>
            Content is intended for personal use only. If you are a creator and
            want your work removed, please contact us.
          </p>

          <p className="text-xs text-gray-500 pt-2 border-t border-white/10">
            {/* Built with ❤️ using React, modern UI/UX practices, and optimized */}
            asset delivery.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutModal;