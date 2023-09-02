const SectionTitle = ({ title, description, link, text }) => {
  return (
    <section className=" flex flex-col text-left mt-[80px] mb-[48px] gap-[8px] ">
      <p className="text-center md:text-left heading-one text-content-primary">
        {title}
      </p>
      <span className=" text-center md:text-left tagline text-content-tertiary">
        {description}{" "}
        <a
          href={link}
          className="underline text-content-tertiary hover:text-content-secondary"
          target="_blank"
          rel="noreferrer"
        >
          {text}
        </a>
      </span>
    </section>
  );
};

export default SectionTitle;
