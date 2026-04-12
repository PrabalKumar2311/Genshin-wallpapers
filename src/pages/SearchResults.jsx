import { useLocation, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

function SearchResults({ wallpapers }) {
  const { search } = useLocation();

  const query =
    new URLSearchParams(search).get("q")?.toLowerCase() || "";

  const results = wallpapers.filter((w) => {
    return (
      w.name?.toLowerCase().includes(query) ||
      w.category?.toLowerCase().includes(query) ||
      w.region?.toLowerCase().includes(query) ||
      w.tags?.some((tag) => tag.toLowerCase().includes(query)) ||
      (query.includes("4k") && w.is4K)
    );
  });

  function getOptimizedUrl(url) {
    return url.replace("/upload/", "/upload/w_800,q_auto,f_auto/");
  }

  return (
    <>
      {/* 🔥 SEO */}
      <Helmet>
        <title>
          {query
            ? `${query} Genshin Impact Wallpapers HD & 4K`
            : "Search Genshin Wallpapers"}
        </title>

        <meta
          name="description"
          content={
            query
              ? `Browse ${results.length} ${query} Genshin Impact wallpapers in HD and 4K. Download high quality anime backgrounds for free.`
              : "Search and explore Genshin Impact wallpapers in HD and 4K."
          }
        />

        <link
          rel="canonical"
          href={`https://genshinwallpapers.netlify.app/search?q=${query}`}
        />

        {/* OG */}
        <meta
          property="og:title"
          content={`${query} Genshin Wallpapers`}
        />
        <meta
          property="og:description"
          content={`Explore ${query} wallpapers from Genshin Impact in HD and 4K.`}
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <div className="px-4 md:px-8 py-5">
        {/* 🔥 HEADING */}
        <h1 className="text-xl md:text-2xl font-bold mb-6">
          Showing results for {query}
          <span className="text-(--text)/50 pl-2">
            ({results.length}{" "}
            {results.length === 1 ? "result" : "results"})
          </span>
        </h1>

        {/* GRID */}
        {results.length === 0 ? (
          <p className="text-(--text)/50">No results found</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {results.map((item) => {
              const optimizedUrl = getOptimizedUrl(item.imageUrl);

              return (
                <Link
                  key={item._id}
                  to={`/wallpaper/${item._id}`}
                  className="h-62.5 relative rounded-2xl overflow-hidden group cursor-pointer shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
                >
                  <img
                    src={optimizedUrl}
                    alt={`${item.name} ${query} genshin wallpaper ${
                      item.is4K ? "4K" : "HD"
                    }`}
                    className="w-full h-full object-cover group-hover:scale-110 duration-500 transition"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-black/80 opacity-0 group-hover:opacity-100 transition" />

                  <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition">
                    <h3 className="text-lg font-semibold text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition duration-300">
                      {item.name}
                    </h3>

                    <p className="text-xs text-white/70 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition duration-300">
                      {item.file.resolution} px
                    </p>
                  </div>

                  <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition" />
                </Link>
              );
            })}
          </div>
        )}

        {/* 🔥 HIDDEN SEO TEXT */}
        <p className="hidden">
          {query
            ? `Find ${query} Genshin Impact wallpapers including characters, regions, scenery, and high quality 4K anime backgrounds.`
            : "Search Genshin Impact wallpapers by character, region, or category."}
        </p>
      </div>
    </>
  );
}

export default SearchResults;