import SubHeading from "../components/SubHeading";
// import { wallpapers } from "../data";
import { useNavigate } from "react-router-dom";

function VersionWallpapers({ wallpapers }) {
  const navigate = useNavigate();

  return (
    <div className="px-4 md:px-8 py-10">
      {/* 🔥 HEADING */}
      <div className="flex items-center justify-between mb-6">
        <SubHeading
        heading="Version Wallpapers"
        color="text-(--text)"
        padding="px-0"
      />

        <button className="text-sm text-white/50">Sort here</button>
      </div>

      {/* 🔥 GRID */}
      <div
        className="
        grid 
        grid-cols-1 
        sm:grid-cols-2 
        md:grid-cols-3 

        gap-5
      "
      >
        {/* using false rn cause dont have Version wallpaers in db */}
        {wallpapers
          .filter((w) => w.category === "region")
          .sort((a, b) => parseFloat(b.name) - parseFloat(a.name))
          .map((item) => (
            <div
              onClick={() => navigate(`/wallpaper/${item._id}`)}
              key={item._id}
              className="h-[250px] relative rounded-2xl overflow-hidden group cursor-pointer"
            >
              {/* IMAGE */}
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />

              {/* GRADIENT */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:from-black/90 transition" />

              {/* CONTENT */}
              <div className="absolute inset-0 flex flex-col justify-end p-4">
                <h3 className="text-lg font-semibold">{item.name}</h3>

                <p className="text-xs text-white/70">
                  {item.region} • {item.resolution}
                </p>
              </div>

              {/* HOVER BORDER */}
              <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition" />
            </div>
          ))}
      </div>
    </div>
  );
}

export default VersionWallpapers;
