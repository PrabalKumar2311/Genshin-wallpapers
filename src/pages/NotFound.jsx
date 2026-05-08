import { Link } from "react-router-dom";
import SubHeading from "../components/SubHeading";
import { Helmet } from "react-helmet-async";

function NotFound() {
  return (
    <>
      {/* 🔥 SEO (VERY IMPORTANT) */}
      <Helmet>
        <title>404 - Page Not Found | Genshin Wallpapers</title>

        <meta
          name="description"
          content="The page you are looking for does not exist. Explore Genshin Impact wallpapers, characters, and 4K anime backgrounds."
        />

        {/* ❌ DO NOT INDEX */}
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="flex flex-col justify-center items-center min-h-[calc(100vh-100px)] overflow-hidden text-center px-4">
        <h1 className="text-9xl font-extrabold pb-5">404</h1>

        <SubHeading 
          heading={"Lost in Teyvat"} 
          color="text-(--text)" 
        />

        <p className="mt-3 text-gray-400 max-w-md text-lg">
          The page you're looking for does not exist or cannot be found.
        </p>

        <Link
          to="/"
          replace={true}
          className="mt-6 px-6 py-2 rounded-xl bg-(--text) text-(--bg) font-medium hover:opacity-80 transition"
        >
          Go to Home
        </Link>
      </div>
    </>
  );
}

export default NotFound;