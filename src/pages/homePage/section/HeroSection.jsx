import book from "../../../assets/image/herosection/book.jpg";
import profilepic from "../../../assets/image/herosection/pp.png";
import CurrentlyReading from "../../../components/ui/CurrentlyReading";
import PageView from "../../../components/pageView/PageView";

const HeroSection = () => {
  return (
    <PageView>
      <section className=" max-w-[580px] flex flex-col gap-[8px]">
        <span className="display-one text-neutral-800">
          <span className="flex">
            <span> Hi! I am </span>
            <span className="gradiant-one">&nbsp;Kiran,</span>
            <img
              src={profilepic}
              alt=" profile "
              className="h-[60px] aspect-square ml-[16px] hover:"
            />
          </span>
          <span className="gradiant-two ">Product Designer</span>
          <span> based on Nepal.</span>
        </span>
        <span className="body-one text-neutral-600">
          With over 2 year of experience, passionate about creating designs that
          not only look good, but also feel good to use and help create
          memorable and enjoyable experiences for users.
        </span>
        {/* Currently Reading */}
        <span className=" mt-[24px] ml-0 mx-auto ">
          <CurrentlyReading
            BookName="The Design of Everyday Things"
            BookImage={book}
          />
        </span>
      </section>
    </PageView>
  );
};

export default HeroSection;
