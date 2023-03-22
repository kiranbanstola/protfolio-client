const ReviewCard = ({ review, name, link, country }) => {
  return (
    <a href={link}>
      <div className="break-inside p-[24px] hoverstate card-24 mb-[24px] ">
        <div className="body-two text-neutral-600 ">{review}</div>
        <div className="flex flex-col mt-[16px]">
          <span className="text-neutral-800 body-one font-spbold">{name}</span>
          <span className="text-neutral-600 caption-two">{country}</span>
        </div>
      </div>
    </a>
  );
};

export default ReviewCard;
