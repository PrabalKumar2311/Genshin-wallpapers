import Masonry from "./components/Masonry";
import { wallpapers } from "./data";

function App() {
  return (
    <div className="bg-[#0f0f0f] min-h-screen text-white">
      {/* Navbar */}
      <div className="sticky top-0 z-50 bg-[#0f0f0f]/80 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center justify-between px-4 md:px-8 py-4">
          <h1 className="text-xl md:text-2xl font-bold tracking-wide">
            Genshin Walls
          </h1>

          <input
            type="text"
            placeholder="Search wallpapers..."
            className="hidden md:block bg-white/10 px-4 py-2 rounded-full text-sm outline-none focus:ring-2 focus:ring-white/30"
          />
        </div>
      </div>

      {/* Masonry */}
      <Masonry images={wallpapers} />
    </div>
  );
}

export default App;