import PageView from "../../components/pageView/PageView";
import book from "../../assets/image/herosection/book.jpg";
import CurrentlyReading from "../../components/ui/CurrentlyReading";

const NowPage = () => {
  return (
    <PageView>
      <div className="text-left py-[64px] ">
        <span className="text-brand-main caption-one ">NOW.</span>
        <p className="heading-one text-neutral-800">What I am Doing Now</p>
        <p className="text-center md:text-left mt-[16px]  body-one text-neutral-600">
          Updated on Tuesday 18th April 2023 from Pokhara, Nepal.
          <span className="text-neutral-800">
            {" "}
            Inspired by{" "}
            <a
              href="https://sive.rs/now"
              className="underline hover:text-neutral-400"
              target="_blank"
              rel="noreferrer"
            >
              {" "}
              Derek Silvers.
            </a>
          </span>
        </p>
      </div>
      {/* Body Section */}
      <section className=" flex flex-col gap-[64px]">
        {/* Reading Section */}
        <div>
          <p className="heading-two text-neutral-800">Reading</p>
          {/* Currently Reading */}
          <span className=" mt-[24px] ml-0 mx-auto ">
            <CurrentlyReading
              BookName="The Design of Everyday Things"
              BookImage={book}
            />
          </span>
        </div>
        {/* Reading Section */}
        <div>
          <p className="heading-two text-neutral-800">Reading</p>
          {/* Currently Reading */}
          <span className=" mt-[24px] ml-0 mx-auto ">Hello</span>
        </div>
      </section>
    </PageView>
  );
};

export default NowPage;
