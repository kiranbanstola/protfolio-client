import PageView from "../../components/pageView/PageView";
import book from "../../assets/image/herosection/book.jpg";
import CurrentlyReading from "../../components/ui/CurrentlyReading";
import SectionTitle from "../../components/ui/SectionTitle";

const NowPage = () => {
  return (
    <PageView>
      <SectionTitle
        title="What I am Doing Now"
        description="Updated on Tuesday 18th April 2023 from Pokhara, Nepal. Inspired by"
        link="https://sive.rs/now"
        text="Derek Silvers"
      />
      <section className=" flex flex-col gap-[64px]">
        {/* Reading Section */}
        <section className="flex flex-col">
          <p className="heading-three text-neutral-800">Reading</p>
          {/* Currently Reading */}
          <CurrentlyReading
            link={
              "https://www.goodreads.com/book/show/17290807-the-design-of-everyday-things"
            }
            BookName="The Design of Everyday Things"
            BookImage={book}
          />
        </section>
        {/* Reading Section */}
      </section>
    </PageView>
  );
};

export default NowPage;
