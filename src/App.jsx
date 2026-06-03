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
const Maintenance = lazy(() => import("./components/Maintenance"));
const Footer = lazy(() => import("./components/Footer"));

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
      <Helmet>
        <title>
          Genshin Impact Wallpapers HD & 4K Download | Genshin Walls
        </title>

        <meta
          name="description"
          content="Download stunning Genshin Impact wallpapers in HD and 4K. Browse character wallpapers, scenery wallpapers, nation themes, version artwork, hangout memories, and more."
        />

        <meta
          name="keywords"
          content="Genshin Impact wallpapers, Genshin wallpapers, 4K wallpapers, anime wallpapers, Furina wallpapers, Raiden Shogun wallpapers, Arlecchino wallpapers, Nahida wallpapers"
        />

        <link rel="canonical" href="https://genshinwallpapers.netlify.app/" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Genshin Impact Wallpapers HD & 4K Download"
        />

        <meta
          property="og:description"
          content="Download stunning Genshin Impact wallpapers in HD and 4K for desktop and mobile."
        />

        <meta
          property="og:url"
          content="https://genshinwallpapers.netlify.app/"
        />

        <meta property="og:type" content="website" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />

        <meta
          name="twitter:title"
          content="Genshin Impact Wallpapers HD & 4K Download"
        />

        <meta
          name="twitter:description"
          content="Download stunning Genshin Impact wallpapers in HD and 4K."
        />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Genshin Walls",
            url: "https://genshinwallpapers.netlify.app",
            description:
              "Download high quality Genshin Impact wallpapers in HD and 4K.",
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
                    title={"Nation Wallpapers Genshin Impact | Mondstadt, Liyue, Inazuma & More"}
                    description={"Browse wallpapers from every Genshin Impact nation including Mondstadt, Liyue, Inazuma, Sumeru, Fontaine and Natlan."}
                  />
                }
              />

              <Route
                path="/all"
                element={
                  <WallpaperGrid
                    wallpapers={filteredWallpapers}
                    title={"All Genshin Impact Wallpapers HD & 4K | Genshin Walls"}
                    description={"Browse every Genshin Impact wallpaper in HD and 4K quality. Download character wallpapers, scenery wallpapers, version artwork, nation themes, and more."}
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
                    title={"Scenery Genshin Impact Scenery Wallpapers HD & 4K | Genshin Walls"}
                    description={"Explore beautiful Genshin Impact scenery wallpapers featuring Fontaine, Natlan, Mondstadt, Liyue, Inazuma, Sumeru and more."}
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
                    title={"Version Genshin Impact Wallpapers HD & 4K | Genshin Walls"}
                    description={"Download official Genshin Impact version wallpapers and update artwork from every major release."}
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
                    title={"Regional Systems Genshin Impact Wallpapers | Genshin Walls"}
                    description={"Browse wallpapers featuring regional mechanics, exploration systems, puzzles, and unique environments from Genshin Impact."}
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
                    title={"Trending Genshin Impact Wallpapers HD & 4K | Genshin Walls"}
                    description={"Browse the most popular and trending Genshin Impact wallpapers in HD and 4K. Discover fan-favorite character wallpapers and latest artwork."}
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
                    title={"4K Genshin Impact 4K Wallpapers Download | Genshin Walls"}
                    description={"Download ultra HD 4K Genshin Impact wallpapers for desktop, laptop, tablet, and mobile devices."}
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
                    title={"Characters Genshin Impact 4K Wallpapers Download | Genshin Walls"}
                    description={"Download ultra HD 4K Genshin Impact wallpapers for desktop, laptop, tablet, and mobile devices."}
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
                    title={"Hangout Memory Genshin Impact Wallpapers HD & 4K | Genshin Walls"}
                    description={"Explore wallpapers from Genshin Impact Hangout Events, character memories, and special story moments."}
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
                    title={"Genshin Impact Wallpapers Collection HD & 4K | Genshin Walls"}
                    description={"Discover unique Genshin Impact wallpapers, artwork collections, special event wallpapers, and miscellaneous designs."}
                    canonical="https://genshinwallpapers.netlify.app/other"
                    heading="Other Wallpapers"
                    filterFn={(w) => w.category === "other"}
                    hiddenText="Other Genshin wallpapers."
                  />
                }
              />
              {/* Have to add a slug to URLs for SEO */}
              <Route
                path="/wallpaper/:id"
                element={<WallpaperDetail wallpapers={filteredWallpapers} />}
              />
              <Route path="/maintenance" element={<Maintenance />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        <Footer mode={mode} />
        </div>
      </div>
    </>
  );
}

export default App;
