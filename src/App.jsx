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
const WallpaperDetail = lazy(() => import("./pages/WallpaperDetail"));
const SearchResults = lazy(() => import("./pages/SearchResults"));
const RegionWallpapers = lazy(() => import("./pages/RegionWallpapers"));
const NotFound = lazy(() => import("./pages/NotFound"));

const WallpaperGrid = lazy(() => import("./pages/WallpaperGrid"));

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

              <Route
                path="/liked"
                element={<Liked wallpapers={filteredWallpapers} />}
              />

              <Route
                path="/history"
                element={<History wallpapers={filteredWallpapers} />}
              />

              <Route
                path="/downloads"
                element={<Downloads wallpapers={filteredWallpapers} />}
              />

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
                path="/all"
                element={
                  <WallpaperGrid
                    wallpapers={filteredWallpapers}
                    title="All Genshin Impact Wallpapers HD & 4K"
                    description="Browse all Genshin Impact wallpapers in HD and 4K."
                    canonical="https://genshinwallpapers.netlify.app/all"
                    heading="All Wallpapers"
                    filterFn={() => true}
                    hiddenText="Browse all Genshin wallpapers."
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
                path="/scenery"
                element={
                  <WallpaperGrid
                    wallpapers={filteredWallpapers}
                    
                    title="Genshin Impact Scenery Wallpapers HD & 4K"
                    description="Download Genshin Impact scenery wallpapers in HD and 4K."
                    canonical="https://genshinwallpapers.netlify.app/scenery"

                    heading="Scenery Wallpapers"
                    filterFn={(w) => w.category === "scenery"}
                    hiddenText="Discover Genshin scenery wallpapers."
                  />
                }
              />

              <Route
                path="/version"
                element={
                  <WallpaperGrid
                    wallpapers={filteredWallpapers}
                    title="Genshin Impact Version Wallpapers HD & 4K"
                    description="Download Genshin Impact version wallpapers in HD and 4K."
                    canonical="https://genshinwallpapers.netlify.app/version"
                    heading="Version Wallpapers"
                    filterFn={(w) => w.category === "version"}
                    sortFn={(a, b) => b.name.localeCompare(a.name)}
                    hiddenText="Discover Genshin version wallpapers."
                  />
                }
              />

              <Route
                path="/regional-systems"
                element={
                  <WallpaperGrid
                    wallpapers={filteredWallpapers}
                    title="Genshin Impact Regional Systems Wallpapers HD & 4K"
                    description="Download Genshin Impact regional systems wallpapers in HD and 4K."
                    canonical="https://genshinwallpapers.netlify.app/regional-systems"
                    heading="Regional Systems Wallpapers"
                    filterFn={(w) => w.category === "regional-system"}
                    hiddenText="Discover Genshin regional systems wallpapers."
                  />
                }
              />

              <Route
                path="/trending"
                element={
                  <WallpaperGrid
                    wallpapers={filteredWallpapers}
                    title="Trending Genshin Impact Wallpapers HD & 4K"
                    description="Browse trending Genshin wallpapers."
                    canonical="https://genshinwallpapers.netlify.app/trending"
                    heading="Trending Wallpapers"
                    filterFn={(w) => w.isTrending}
                    hiddenText="Trending Genshin wallpapers."
                  />
                }
              />

              <Route
                path="/4k"
                element={
                  <WallpaperGrid
                    wallpapers={filteredWallpapers}
                    title="4K Genshin Impact Wallpapers"
                    description="Download Genshin Impact 4K wallpapers."
                    canonical="https://genshinwallpapers.netlify.app/4k"
                    heading="4K Wallpapers"
                    filterFn={(w) => w.is4K}
                    hiddenText="4K Genshin wallpapers."
                  />
                }
              />

              <Route
                path="/characters"
                element={
                  <WallpaperGrid
                    wallpapers={filteredWallpapers}
                    title="Genshin Character Wallpapers HD & 4K"
                    description="Browse Genshin Impact character wallpapers."
                    canonical="https://genshinwallpapers.netlify.app/characters"
                    heading="Character Wallpapers"
                    filterFn={(w) => w.category === "character"}
                    hiddenText="Character wallpapers from Genshin Impact."
                  />
                }
              />

              <Route
                path="/hangout"
                element={
                  <WallpaperGrid
                    wallpapers={filteredWallpapers}
                    title="Genshin Hangout Wallpapers"
                    description="Explore Genshin Impact hangout wallpapers."
                    canonical="https://genshinwallpapers.netlify.app/hangout"
                    heading="Hangout Wallpapers"
                    filterFn={(w) => w.category === "hangout"}
                    hiddenText="Hangout wallpapers from Genshin Impact."
                  />
                }
              />

              <Route
                path="/other"
                element={
                  <WallpaperGrid
                    wallpapers={filteredWallpapers}
                    title="Other Genshin Wallpapers"
                    description="Browse other Genshin wallpapers."
                    canonical="https://genshinwallpapers.netlify.app/other"
                    heading="Other Wallpapers"
                    filterFn={(w) => w.category === "other"}
                    hiddenText="Other Genshin wallpapers."
                  />
                }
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
