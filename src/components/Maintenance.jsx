import { Link } from "react-router-dom";
import SubHeading from "./SubHeading";
import { Helmet } from "react-helmet-async";

function Maintenance() {
  return (
    <>
      <Helmet>
        <title>Under Maintenance | Genshin Walls</title>

        <meta
          name="description"
          content="Genshin Walls is currently undergoing maintenance. We'll be back shortly with more wallpapers and improvements."
        />

        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="flex flex-col justify-center items-center min-h-[calc(100vh-100px)] overflow-hidden text-center px-4">
        <h1 className="text-7xl md:text-9xl font-extrabold pb-5">
          🚧
        </h1>

        <SubHeading
          heading={"Under Maintenance"}
          color="text-(--text)"
        />

        <p className="mt-3 text-(--text)/60 max-w-md text-lg">
          This area of Teyvat is currently under maintenance.
        </p>

        <p className="mt-2 text-(--text)/40 max-w-md">
          Please check back later. Thank you for your
          patience and support.
        </p>

        <Link
          to="/"
          replace={true}
          className="mt-6 px-6 py-2 rounded-xl bg-(--text) text-(--bg) font-medium hover:opacity-80 transition"
        >
          Back to Home
        </Link>
      </div>
    </>
  );
}

export default Maintenance;