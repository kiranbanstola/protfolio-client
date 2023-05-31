const SectionTitle = ({ title, description, link, text }) => {
  return (
    <section className=" flex flex-col text-left mt-[64px] mb-[56px] gap-[8px] ">
      <p className="text-center md:text-left heading-one text-neutral-800">
        {title}
      </p>
      <span className=" text-center md:text-left  body-one text-neutral-600">
        {description}{" "}
        <a
          href={link}
          className="underline text-neutral-900 hover:text-neutral-600"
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
