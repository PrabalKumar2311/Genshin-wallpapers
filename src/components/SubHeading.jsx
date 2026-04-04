function SubHeading({
  heading,
  color = "text-black",
  padding = "px-6",
}) {
  return (
    <h1
      className={`text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-bold transition-colors duration-550 ${padding} ${color}`}
    >
      {heading}
    </h1>
  );
}

export default SubHeading;
