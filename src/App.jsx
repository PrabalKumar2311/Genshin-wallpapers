import { useEffect, useState, useLayoutEffect, lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Heading from "./components/Heading";
import Hero from "./components/Hero";
const Masonry = lazy(() => import("./components/Masonry"));
import Regions from "./components/Regions";
import VersionSection from "./components/VersionSection";
import RegionalSystemSection from "./components/RegionalSystemSection";
import ScrollToTop from "./components/ScrollToTop";
import HangoutSection from "./components/HangoutSection";
import TrendingSection from "./components/TrendingSection";

// Pages
const Liked = lazy(() => import("./pages/Liked"));
const Downloads = lazy(() => import("./pages/Downloads"));
const History = lazy(() => import("./pages/History"));
const VersionWallpapers = lazy(() => import("./pages/VersionWallpapers"));
const RegionalSystems = lazy(() => import("./pages/RegionSystems"));
const WallpaperDetail = lazy(() => import("./pages/WallpaperDetail"));
const FourK = lazy(() => import("./pages/FourK"));
const SearchResults = lazy(() => import("./pages/SearchResults"));
const RegionWallpapers = lazy(() => import("./pages/RegionWallpapers"));
const All = lazy(() => import("./pages/All"));
const Scenery = lazy(() => import("./pages/Scenery"));
const Trending = lazy(() => import("./pages/Trending"));
const Hangout = lazy(() => import("./pages/Hangout"));
const Characters = lazy(() => import("./pages/Characters"));
const Other = lazy(() => import("./pages/Other"));

function App() {
  const [mode, setMode] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark");
    localStorage.setItem("theme", mode);
  }, [mode]);

  // 🧠 Curated Mode
  const [curatedMode, setCuratedMode] = useState(() => {
    return localStorage.getItem("curated") === "true";
  });

  useEffect(() => {
    localStorage.setItem("curated", curatedMode);
  }, [curatedMode]);

  // 📦 Data
  const [wallpapers, setWallpapers] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const API = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    async function fetchWallpapers() {
      const res = await fetch(`${API}/wallpapers`);
      // https://genshin-wallpaper-backend.onrender.com
        // http://localhost:3000
      const data = await res.json();
      setWallpapers(data);
    }
    fetchWallpapers();
  }, []);

  // 🔥 FILTER LOGIC
  const filteredWallpapers = curatedMode
    ? wallpapers
    : wallpapers.filter((w) => w.isSafe !== false);

  return (
    <div className="flex bg-(--bg) text-(--text) min-h-screen">
      <Sidebar
        mode={mode}
        setMode={setMode}
        curatedMode={curatedMode}
        setCuratedMode={setCuratedMode}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="flex-1 pb-14 md:pb-0">
        <Navbar wallpapers={filteredWallpapers} mode={mode} />

        <ScrollToTop />

        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <section>
                    <Hero />
                  </section>

                  <section id="versions">
                    <div className="px-4 md:px-8">
                      <Heading
                        heading="Version Wallpapers"
                        color="text-(--text)"
                        padding="px-4 md:px-8"
                      />
                    </div>
                    <VersionSection wallpapers={wallpapers} />
                  </section>

                  <TrendingSection wallpapers={wallpapers} />

                  <section>
                    <div className="px-4 md:px-8">
                      <Heading
                        heading="Regional Systems"
                        color="text-(--text)"
                        padding="px-4 md:px-8"
                      />
                    </div>
                    <RegionalSystemSection wallpapers={filteredWallpapers} />
                  </section>

                  <section>
                    <div className="px-4 md:px-8">
                      <Heading
                        heading="Nations"
                        color="text-(--text)"
                        padding="px-4 md:px-8"
                      />
                    </div>
                    <Regions mode={mode} />
                  </section>

                  <section>
                    <div className="px-4 md:px-8">
                      <Heading
                        heading="Hangout Memories"
                        color="text-(--text)"
                        padding="px-4 md:px-8"
                      />
                    </div>
                    <HangoutSection wallpapers={wallpapers} />
                  </section>


                  <section>
                    <div className="px-4 md:px-8">
                      <Heading
                        heading="Featured"
                        color="text-(--text)"
                        padding="px-4 md:px-8"
                      />
                    </div>
                    <Masonry
                      images={filteredWallpapers}
                      setWallpapers={setWallpapers}
                    />
                  </section>
                </>
              }
            />

            <Route path="/all" element={<All wallpapers={filteredWallpapers} />} />
            <Route path="/scenery" element={<Scenery wallpapers={filteredWallpapers} />} />
            <Route path="/trending" element={<Trending wallpapers={filteredWallpapers} />} />
            <Route path="/liked" element={<Liked />} />
            <Route path="/downloads" element={<Downloads />} />
            <Route path="/history" element={<History />} />
            <Route path="/search" element={<SearchResults wallpapers={filteredWallpapers} />} />
            <Route path="/regions" element={ <Regions mode={mode} showHeading={true} headingText="All Regions" />
              }
            />
            <Route path="/region/:regionName" element={ <RegionWallpapers wallpapers={wallpapers} setWallpapers={setWallpapers}/>
              }
            />
            <Route path="/4k" element={<FourK wallpapers={filteredWallpapers} />} />
            <Route path="/version" element={<VersionWallpapers wallpapers={filteredWallpapers} />} />
            <Route path="/regional-systems" element={<RegionalSystems wallpapers={filteredWallpapers} />} />
            <Route path="/characters" element={<Characters wallpapers={filteredWallpapers} />} />
            <Route path="/hangout" element={<Hangout wallpapers={filteredWallpapers} />} />
            <Route path="/other" element={<Other wallpapers={filteredWallpapers} />} />
            <Route path="/wallpaper/:id" element={<WallpaperDetail wallpapers={filteredWallpapers} />} />
          </Routes>
        </Suspense>
      </div>
    </div>
  );
}

export default App;