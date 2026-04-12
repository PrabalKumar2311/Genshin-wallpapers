import { useParams } from "react-router-dom";
import Masonry from "../components/Masonry";
import SubHeading from "../components/SubHeading";
import { Helmet } from "react-helmet-async";

function RegionWallpapers({ wallpapers, setWallpapers }) {
  const { regionName } = useParams();

  const formattedRegion =
    regionName.charAt(0).toUpperCase() + regionName.slice(1);

  // 🎯 FILTER LOGIC
  const filteredWallpapers = wallpapers.filter(
    (img) => img.region?.toLowerCase() === regionName.toLowerCase()
  );

  return (
    <>
      {/* 🔥 DYNAMIC SEO */}
      <Helmet>
        <title>
          {formattedRegion} Wallpapers HD & 4K | Genshin Impact
        </title>

        <meta
          name="description"
          content={`Download ${formattedRegion} wallpapers from Genshin Impact in HD and 4K. Explore anime backgrounds, landscapes, and character scenes from ${formattedRegion}.`}
        />

        <link
          rel="canonical"
          href={`https://genshinwallpapers.netlify.app/region/${regionName}`}
        />

        {/* OG */}
        <meta
          property="og:title"
          content={`${formattedRegion} Genshin Wallpapers`}
        />
        <meta
          property="og:description"
          content={`Explore ${formattedRegion} wallpapers in HD and 4K quality.`}
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <div className="py-10">
        <SubHeading
          heading={formattedRegion}
          color="text-(--text)"
          padding="px-4 md:px-8"
        />

        <Masonry
          images={filteredWallpapers}
          setWallpapers={setWallpapers}
        />

        {/* 🔥 HIDDEN SEO TEXT */}
        <p className="hidden">
          Browse {formattedRegion} wallpapers from Genshin Impact including HD
          and 4K anime backgrounds, landscapes, and character scenes optimized
          for mobile and desktop.
        </p>
      </div>
    </>
  );
}

export default RegionWallpapers;