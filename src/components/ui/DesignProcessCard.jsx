const DesignProcessCard = ({
  designNumber,
  designTitle,
  designDescription,
}) => {
  return (
    <section className="flex flex-col p-[16px]">
      <span className="label-1-low text-secondary-main">{designNumber}</span>
      <hr className="my-[8px]" />
      <span className="flex heading-2-m text-neutral-900">{designTitle}</span>
      <span className="body-2-r text-neutral-600 text-justify">
        {designDescription}
      </span>
    </section>
  );
};

export default DesignProcessCard;
