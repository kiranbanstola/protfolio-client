const SectionTitle = ({ title, description, link, text }) => {
  return (
    <section className=" flex flex-col text-left mt-[80px] md:mt-[120px] mb-[48px] ">
      <p className="text-left display-section text-primary-main">{title}</p>
      <span className=" text-left tagline text-content-tertiary">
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
