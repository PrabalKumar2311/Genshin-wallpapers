import { useParams } from "react-router-dom";
import Masonry from "../components/Masonry";
import SubHeading from "../components/SubHeading";

function RegionWallpapers({ wallpapers, setWallpapers }) {
  const { regionName } = useParams();

  // 🎯 FILTER LOGIC
  const filteredWallpapers = wallpapers.filter(
    (img) => img.region?.toLowerCase() === regionName.toLowerCase(),
  );

  return (
    <div className="px-4 md:px-8">
      <SubHeading
        heading={regionName.charAt(0).toUpperCase() + regionName.slice(1)}
        color="text-(--text)"
        padding="px-4 md:px-8"
      />

      <Masonry images={filteredWallpapers} setWallpapers={setWallpapers} />
    </div>
  );
}

export default RegionWallpapers;
