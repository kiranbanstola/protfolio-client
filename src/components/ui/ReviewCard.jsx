const ReviewCard = ({ review, name, link, country }) => {
  return (
    <a href={link}>
      <div className="break-inside p-[24px] hoverstate card-24 mb-[24px] ">
        <div className="body-one text-neutral-600 ">{review}</div>
        <div className="flex flex-col mt-[16px]">
          <span className="text-neutral-800 heading-three font-bold">
            {name}
          </span>
          <span className="text-neutral-600 body-two">{country}</span>
        </div>
      </div>
    </a>
  );
};

export default ReviewCard;
