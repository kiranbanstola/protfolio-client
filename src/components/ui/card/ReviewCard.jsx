import quote from "../../../assets/svg/quote.svg";
import CustomPortableText from "../../CustomPortableText/CustomPortableText";

const ReviewCard = ({ review }) => {
  return (
    <section className="h-fit md:h-[560px] flex flex-col items-start p-6 rounded-2xl bg-neutral-50 mb-6 gap-4   ">
      <img src={quote} alt="" className="h-6 left-0" />

      <div className="h-full text-neutral-600">
        <CustomPortableText value={review.message.overview} />
      </div>

      <div className="flex flex-row gap-4 items-center">
        <img
          src={review.image.asset.url}
          alt={review.username}
          className="h-10 aspect-square rounded-full"
        />
        <div className="flex flex-col ">
          <span className="text-neutral-900 heading-three">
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
