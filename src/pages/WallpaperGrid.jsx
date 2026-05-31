import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import SubHeading from "../components/SubHeading";

function WallpaperGrid({
  wallpapers,
  title,
  description,
  canonical,
  heading,
  filterFn,
  hiddenText,
  sortFn,
}) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (wallpapers && wallpapers.length > 0) {
      setTimeout(() => setLoading(false), 300);
    }
  }, [wallpapers]);

  function getOptimizedUrl(url) {
    return url.replace("/upload/", "/upload/w_700,q_auto,f_auto/");
  }

  return (
    <>
      <Helmet>
        {/* Primary SEO */}
        <title>{title}</title>

        <meta name="description" content={description} />

        <link rel="canonical" href={canonical} />

        {/* Search Engine */}
        <meta name="robots" content="index, follow" />

        <meta name="googlebot" content="index, follow" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />

        <meta property="og:title" content={title} />

        <meta property="og:description" content={description} />

        <meta property="og:url" content={canonical} />

        <meta property="og:site_name" content="Genshin Walls" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />

        <meta name="twitter:title" content={title} />

        <meta name="twitter:description" content={description} />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: heading,
            description: description,
            url: canonical,
            isPartOf: {
              "@type": "WebSite",
              name: "Genshin Walls",
              url: "https://genshinwallpapers.netlify.app",
            },
          })}
        </script>
      </Helmet>

      <div className="px-4 md:px-8 py-10">
        <div className="flex items-center justify-between mb-6">
          <SubHeading heading={heading} color="text-(--text)" padding="px-0" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {loading &&
            Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className="h-60 md:h-60 xl:h-60 rounded-2xl bg-(--text)/20 animate-pulse relative overflow-hidden"
              />
            ))}

          {!loading &&
            wallpapers
              .filter(filterFn)
              .sort(sortFn)
              .map((item) => {
                const optimizedUrl = getOptimizedUrl(item.imageUrl);

                return (
                  <Link
                    to={`/wallpaper/${item._id}`}
                    key={item._id}
                    className="h-62.5 relative rounded-2xl overflow-hidden group cursor-pointer shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
                  >
                    <img
                      src={optimizedUrl}
                      alt={`${item.name} Genshin Impact wallpaper ${
                        item.is4K ? "4K" : "HD"
                      }`}
                      className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />

                    <div className="absolute inset-0 flex flex-col justify-end p-4">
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

        <p className="hidden">{hiddenText}</p>
      </div>
    </>
  );
}

export default WallpaperGrid;
