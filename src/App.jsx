import { useEffect, useState, useLayoutEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";

// Components
const Navbar = lazy(() => import("./components/Navbar"));
const Sidebar = lazy(() => import("./components/Sidebar"));
const Heading = lazy(() => import("./components/Heading"));
const Hero = lazy(() => import("./components/Hero"));
const Masonry = lazy(() => import("./components/Masonry"));
const Regions = lazy(() => import("./components/Regions"));
const VersionSection = lazy(() => import("./components/VersionSection"));
const RegionalSystemSection = lazy(
  () => import("./components/RegionalSystemSection"),
);
const ScrollToTop = lazy(() => import("./components/ScrollToTop"));
const HangoutSection = lazy(() => import("./components/HangoutSection"));
const TrendingSection = lazy(() => import("./components/TrendingSection"));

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
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  const location = useLocation();

  const [mode, setMode] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark");
    localStorage.setItem("theme", mode);
  }, [mode]);

  const [curatedMode, setCuratedMode] = useState(() => {
    return localStorage.getItem("curated") === "true";
  });

  useEffect(() => {
    localStorage.setItem("curated", curatedMode);
  }, [curatedMode]);

  const [wallpapers, setWallpapers] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const API = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    async function fetchWallpapers() {
      const res = await fetch(`${API}/wallpapers`);
      const data = await res.json();
      setWallpapers(data);
    }
    fetchWallpapers();
  }, []);

  const filteredWallpapers = curatedMode
    ? wallpapers
    : wallpapers.filter((w) => w.isSafe !== false);

  // 🔥 Dynamic SEO Title
  const getTitle = () => {
    const path = location.pathname;

    if (path === "/") return "Genshin Impact Wallpapers HD & 4K";
    if (path === "/trending") return "Trending Genshin Wallpapers";
    if (path === "/4k") return "4K Genshin Wallpapers";
    if (path === "/characters") return "Genshin Characters Wallpapers";
    if (path === "/scenery") return "Genshin Scenery Wallpapers";

    return "Genshin Wallpapers";
  };

  return (
    <>
      {/* 🔍 GLOBAL SEO (no UI impact) */}
      <Helmet>
        <title>{getTitle()}</title>
        <meta
          name="description"
          content="Download high-quality Genshin Impact wallpapers in HD and 4K. Explore characters, scenery, and trending anime wallpapers."
        />
        <link
          rel="canonical"
          href={`https://yourdomain.com${location.pathname}`}
        />

        {/* 🔥 Structured Data (BIG SEO BOOST) */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Genshin Wallpapers",
            url: "https://yourdomain.com",
          })}
        </script>
      </Helmet>

      {/* 🔥 YOUR UI — UNTOUCHED */}
      <div className="flex bg-(--bg) text-(--text) min-h-screen transition-colors duration-550">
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

          <Suspense
            fallback={
              <div className="flex items-center justify-center h-screen">
                <div className="w-8 h-8 border-[3px] border-zinc-300 border-t-zinc-900 rounded-full animate-spin"></div>
              </div>
            }
          >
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
                      <VersionSection wallpapers={filteredWallpapers} />
                    </section>

                    <TrendingSection wallpapers={filteredWallpapers} />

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
                      <HangoutSection wallpapers={filteredWallpapers} />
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

              {/* routes unchanged */}
              <Route
                path="/all"
                element={<All wallpapers={filteredWallpapers} />}
              />
              <Route
                path="/scenery"
                element={<Scenery wallpapers={filteredWallpapers} />}
              />
              <Route
                path="/trending"
                element={<Trending wallpapers={filteredWallpapers} />}
              />
              <Route path="/liked" element={<Liked />} />
              <Route path="/downloads" element={<Downloads />} />
              <Route path="/history" element={<History />} />
              <Route
                path="/search"
                element={<SearchResults wallpapers={filteredWallpapers} />}
              />
              <Route
                path="/regions"
                element={
                  <Regions
                    mode={mode}
                    showHeading={true}
                    headingText="All Regions"
                  />
                }
              />
              <Route
                path="/region/:regionName"
                element={
                  <RegionWallpapers
                    wallpapers={wallpapers}
                    setWallpapers={setWallpapers}
                  />
                }
              />
              <Route
                path="/4k"
                element={<FourK wallpapers={filteredWallpapers} />}
              />
              <Route
                path="/version"
                element={<VersionWallpapers wallpapers={filteredWallpapers} />}
              />
              <Route
                path="/regional-systems"
                element={<RegionalSystems wallpapers={filteredWallpapers} />}
              />
              <Route
                path="/characters"
                element={<Characters wallpapers={filteredWallpapers} />}
              />
              <Route
                path="/hangout"
                element={<Hangout wallpapers={filteredWallpapers} />}
              />
              <Route
                path="/other"
                element={<Other wallpapers={filteredWallpapers} />}
              />
              <Route
                path="/wallpaper/:id"
                element={<WallpaperDetail wallpapers={filteredWallpapers} />}
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </div>
      </div>
    </>
  );
}

export default App;
