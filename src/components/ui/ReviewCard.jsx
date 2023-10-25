import quote from "../../assets/svg/quote.svg";

const ReviewCard = ({ review, name, link, country }) => {
  return (
    <a href={link}>
      <div className="break-inside flex flex-col items-start p-[24px] hoverstate card-24 mb-[24px] gap-[16px]  ">
        <img src={quote} alt="" className="h-[24px] left-0" />
        <div className="tagline text-content-secondary">{review}</div>
        <div className="flex flex-col ">
          <span className="text-content-primary heading-three">{name}</span>
          <span className="text-content-tertiary body-one">{country}</span>
        </div>
      </div>
    </a>
  );
};

export default ReviewCard;
