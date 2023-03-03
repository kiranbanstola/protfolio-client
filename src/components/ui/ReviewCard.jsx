const ReviewCard = ({ review, name, link, country }) => {
  return (
    <a href={link}>
      <div className="bg-neutral-50  mt-[16px] p-[32px] rounded-[16px] transition-all duration-300 hover:scale-105 relative">
        <div className="flex flex-col">
          <span className="text-neutral-800 heading-three">{name}</span>
          <span className="text-neutral-600 caption-two">{country}</span>
        </div>
        <div className="body-two text-neutral-700 mt-[8px]">{review}</div>
      </div>
    </a>
  );
};

export default ReviewCard;
