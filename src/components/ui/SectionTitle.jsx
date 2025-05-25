const SectionTitle = ({ title, description }) => {
  return (
    <section className=" flex flex-col text-left mt-20 md:mt-32 mb-12 ">
      <p className="text-center display-two text-neutral-900">{title}</p>
      <span className=" text-center md:text-2xl md:leading-relaxed tagline text-neutral-600">
        {description}{" "}
      </span>
    </section>
  );
};

export default SectionTitle;
