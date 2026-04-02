function SubHeading({ heading, color = "text-black" }) {
  return (
    <div className="flex items-center w-full my-8">

      {/* LEFT LINE */}
      <div className="flex-1 h-[1px] bg-current opacity-40" />

      {/* TEXT */}
      <h1
        className={`px-4 text-4xl text-center font-semibold tracking-wider ${color}`}
      >
        {heading}
      </h1>

      {/* RIGHT LINE */}
      <div className="flex-1 h-[1px] bg-current opacity-40" />

    </div>
  );
}

export default SubHeading;