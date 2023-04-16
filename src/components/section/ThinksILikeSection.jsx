import PageView from "../pageView/PageView";

const ThinksILikeSection = () => {
  return (
    <PageView>
      <div className="text-left py-[64px] ">
        <span className="text-brand-main caption-one ">Moments.</span>
        <p className="heading-one text-neutral-800">Things I Like to do.</p>
      </div>
      <div className="text-center md:text-left justify-start body-one text-neutral-600">
        Travel, Read Books, minimalism, coffee, offroad cycling, Apple…
      </div>
    </PageView>
  );
};

export default ThinksILikeSection;
