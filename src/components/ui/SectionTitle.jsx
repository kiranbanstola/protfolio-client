const SectionTitle = ({ title, description, link, text }) => {
  return (
    <section className=" flex flex-col text-left mt-20 md:mt-32 mb-12 ">
      <p className="text-left display-two text-neutral-900">{title}</p>
      <span className=" text-left tagline text-neutral-600">
        {description}{" "}
        <a
          href={link}
          className="underline text-neutral-900 hover:text-mint_green-400"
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
