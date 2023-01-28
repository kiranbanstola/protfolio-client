import { IconQuote } from "@tabler/icons";

const ReviewSection = () => {
  return (
    <div className="bg-neutral-200 p-[48px] rounded-[32px]">
      <div className="relative">
        <IconQuote className="  text-neutral-600  " size={48} />
        <p className="text-neutral-600">
          I had recently designed my portfolio with Kiran and was impressed by
          his understanding of UI/UX principles and attention to detail. His
          work showed a wide range of design talents as well as the ability to
          create attractive, functional designs. Kiran clearly enjoys his work
          and wants to deliver the best outcomes for his clients. I highly
          recommended Kiran for any UI/UX design.
        </p>
      </div>

      <div className="flex items-center mt-4">
        <div>
          <p className="text-neutral-700 font-medium">Ajayakce</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewSection;
