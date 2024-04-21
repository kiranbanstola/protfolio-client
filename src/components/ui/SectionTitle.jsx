const SectionTitle = ({ title, description, link, text }) => {
  return (
    <section className=" flex flex-col text-left mt-[80px] md:mt-[120px] mb-[48px] ">
      <p className="text-left display-two text-charcoal_grey-900">{title}</p>
      <span className=" text-left tagline text-charcoal_grey-600">
        {description}{" "}
        <a
          href={link}
          className="underline text-charcoal_grey-900 hover:text-mint_green-400"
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
