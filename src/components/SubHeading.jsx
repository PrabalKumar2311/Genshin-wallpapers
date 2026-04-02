function SubHeading({ heading, color = "text-black" }) {
  return <h1 className={`text-4xl font-semibold transition-colors duration-550 ${color}`}>{heading}</h1>;
}

export default SubHeading;
