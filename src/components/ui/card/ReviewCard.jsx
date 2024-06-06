import quote from "../../../assets/svg/quote.svg";
import CustomPortableText from "../../CustomPortableText/CustomPortableText";

const ReviewCard = ({ review }) => {
  return (
    <section className="h-fit md:h-[560px] flex flex-col items-start p-[24px] rounded-[24px] bg-charcoal_grey-50 mb-[24px] gap-[16px]   ">
      <img src={quote} alt="" className="h-[24px] left-0" />

      <div className="h-full text-charcoal_grey-600">
        <CustomPortableText value={review.message.overview} />
      </div>

      <div className="flex flex-row gap-[16px] items-center">
        <img
          src={review.image.asset.url}
          alt={review.username}
          className="h-[40px] aspect-square rounded-full"
        />
        <div className="flex flex-col ">
          <span className="text-charcoal_grey-900 heading-three">
            {review.username}
          </span>
          <span className="text-content-tertiary body-one">
            {review.rolecompany}
          </span>
        </div>
      </div>
    </section>
  );
};

export default ReviewCard;
