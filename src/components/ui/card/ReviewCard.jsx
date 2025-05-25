import quote from "../../../assets/svg/quote.svg";
import CustomPortableText from "../../CustomPortableText/CustomPortableText";

const ReviewCard = ({ review }) => {
  return (
    <section className="relative group ">
      {/* Background Paper Layers */}
      <div className="absolute  inset-0 -z-10 scale-90 group-hover:scale-100 transition-all duration-300 ease-in-out">
        <div className="absolute inset-0 bg-neutral-300 rounded-3xl shadow-md transform -rotate-2 scale-100"></div>
        <div className="absolute inset-0 bg-neutral-200 rounded-3xl shadow-sm transform rotate-3 scale-100"></div>
      </div>
      {/* Main Card */}
      <section className="h-[700px] w-[420px] justify-between flex flex-col items-start p-6 rounded-[28px] hover:shadow-md bg-white  gap-4">
        <div className="h-fit text-neutral-600">
          <img src={quote} alt="" className="h-6 left-0 mb-4" />
          <CustomPortableText value={review.message.overview} />
        </div>
        <div className="flex flex-row gap-4 items-center">
          <img
            src={review.image.asset.url}
            alt={review.username}
            className="h-16 aspect-square rounded-full"
          />
          <div className="flex flex-col">
            <span className="text-neutral-900 heading-three">
              {review.username}
            </span>
            <span className="text-content-tertiary body-two">
              {review.rolecompany}
            </span>
            <span className="text-content-tertiary body-two">
              {review.reviewdate}
            </span>
          </div>
        </div>
      </section>
    </section>
  );
};

export default ReviewCard;
