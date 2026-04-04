function Heading({ heading, color = "text-black" }) {
  return (
    <div className="flex items-center w-full my-8">

      {/* LEFT LINE */}
      <div className="flex-1 h-px bg-(--text) opacity-40" />

      {/* TEXT */}
      <h1
        className={`text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-bold transition-colors duration-550 ${color}`}
      >
        {heading}
      </h1>

      {/* RIGHT LINE */}
      <div className="flex-1 h-px bg-(--text) opacity-40" />

    </div>
  );
}

export default Heading;