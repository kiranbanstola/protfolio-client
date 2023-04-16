import ReviewCard from "../../../components/ui/ReviewCard";

const ReviewSection = () => {
  return (
    <section className=" w-full  my-[160px] ">
      <div className="text-left pt-[64px] ">
        <span className="text-brand-main caption-one">Review.</span>
        <p className="heading-one text-neutral-800">
          Kind words from the people who hired me.
        </p>

        <div className=" mt-[40px] masonry-1-col sm:masonry-2-col md:masonry-3-col ">
          <ReviewCard
            name="Jakuubkoo"
            country="Czech Republic"
            review="This is really amazing work, cheap price, fast service, Kiran Banstola is very friendly and understand everything what I wanted and ofcourse done it."
            // link=" "
          />
          <ReviewCard
            name="Fiverr Client"
            country="Australia"
            review="I had recently designed my portfolio with Kiran and was
                  impressed by his understanding of UI/UX principles and attention to
                  detail. His work showed a wide range of design talents as well as the
                  ability to create attractive, functional designs. Highly recommended Kiran for any UI/UX design."
            link="https://www.fiverr.com/kiranbanstola?public_mode=true"
          />
          <ReviewCard
            name="Upwork Client"
            country="Australia"
            review="High quality work, fast turnaround and great communication. Highly recommended."
            link="https://www.upwork.com/freelancers/~014e14af4f0d472369"
          />
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
