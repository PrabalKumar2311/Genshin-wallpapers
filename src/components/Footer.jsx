import { Link } from "react-router-dom";
import { FaGithub, FaDiscord } from "react-icons/fa";
import { ChevronDown } from "lucide-react";

function Footer({ mode }) {
  const links = [
    { label: "All", path: "/all" },
    { label: "Trending", path: "/trending" },
    { label: "Characters", path: "/characters" },
    { label: "4K Wallpapers", path: "/4k" },
    { label: "Scenery", path: "/scenery" },
    { label: "Nations", path: "/regions" },
  ];

  const categories = [
    { label: "Version Wallpapers", path: "/version" },
    { label: "Regional Systems", path: "/regional-systems" },
    { label: "Hangout Memories", path: "/hangout" },
    { label: "Other", path: "/other" },
  ];

  return (
    <footer
      className={`border-t mt-16 ${
        mode === "dark"
          ? "border-white/10"
          : "border-gray-300"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        {/* DESKTOP */}
        <div className="hidden md:grid md:grid-cols-4 gap-10">
          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-semibold mb-3">
              <span className="text-yellow-400">
                Genshin
              </span>{" "}
              Walls
            </h2>

            <p className="text-sm text-(--text)/70 leading-relaxed">
              High quality Genshin Impact wallpapers,
              character artwork, scenery shots,
              regional systems and official version
              wallpapers in one place.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-2">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-(--text)/70 hover:text-yellow-400 transition"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* CATEGORIES */}
          <div>
            <h3 className="font-semibold mb-4">
              Categories
            </h3>

            <div className="flex flex-col gap-2">
              {categories.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-sm text-(--text)/70 hover:text-yellow-400 transition"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* INFO */}
          <div>
            <h3 className="font-semibold mb-4">
              Information
            </h3>

            <div className="flex flex-col gap-2 text-sm text-(--text)/70">
              <Link to="/maintenance">Privacy Policy</Link>
              <Link to="/maintenance">Terms of Service</Link>
              <Link to="/maintenance">Contact</Link>

              <div className="flex gap-4 mt-3">
                <a href="#">
                  <FaGithub size={18} />
                </a>

                <a href="#">
                  <FaDiscord size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE */}
        <div className="md:hidden">
          {/* BRAND */}
          <div className="mb-6">
            <h2 className="text-2xl font-semibold mb-3">
              <span className="text-yellow-400">
                Genshin
              </span>{" "}
              Walls
            </h2>

            <p className="text-sm text-(--text)/70">
              High quality Genshin Impact wallpapers,
              character artwork, scenery shots and
              official version wallpapers.
            </p>
          </div>

          {/* QUICK LINKS */}
          <details className="border-t border-(--text)/10 py-4 group">
            <summary className="flex items-center justify-between cursor-pointer list-none font-medium">
              Quick Links
              <ChevronDown
                size={18}
                className="transition group-open:rotate-180"
              />
            </summary>

            <div className="flex flex-col gap-3 mt-4">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-(--text)/70"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </details>

          {/* CATEGORIES */}
          <details className="border-t border-(--text)/10 py-4 group">
            <summary className="flex items-center justify-between cursor-pointer list-none font-medium">
              Categories
              <ChevronDown
                size={18}
                className="transition group-open:rotate-180"
              />
            </summary>

            <div className="flex flex-col gap-3 mt-4">
              {categories.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-sm text-(--text)/70"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>

          {/* INFO */}
          <details className="border-t border-b border-(--text)/10 py-4 group">
            <summary className="flex items-center justify-between cursor-pointer list-none font-medium">
              Information
              <ChevronDown
                size={18}
                className="transition group-open:rotate-180"
              />
            </summary>

            <div className="flex flex-col gap-3 mt-4 text-sm text-(--text)/70">
              <Link to="/maintenance">Privacy Policy</Link>
              <Link to="/maintenance">Terms of Service</Link>
              <Link to="/maintenance">Contact</Link>

              <div className="flex gap-4 mt-2">
                <a href="#">
                  <FaGithub size={18} />
                </a>

                <a href="#">
                  <FaDiscord size={18} />
                </a>
              </div>
            </div>
          </details>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-(--text)/10 mt-10 pt-6 flex justify-center items-center">
          <p className="text-xs text-(--text)/50 text-center">
            © {new Date().getFullYear()} Genshin Walls.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;