// import { IconChevronRight } from "@tabler/icons";
// import { Navigate } from "react-router-dom";
// import Button from "../../../components/ui/Button";
import book from "../../../assets/image/herosection/book.jpg";
import CurrentlyReading from "../../../components/ui/CurrentlyReading";

const HeroSection = () => {
  return (
    <section className=" max-w-[580px] flex flex-col gap-[8px]">
      <span className="display-one text-neutral-800">
        <span> Hi! I am </span>
        <span className="gradiant-one hover:texthover ">Kiran,</span>
        <br />
        <span className="gradiant-two hover:texthover">Product Designer</span>
        <span> based on Nepal.</span>
      </span>
      <span className="body-one  text-neutral-600">
        With over 2 year of experience, passionate about creating designs that
        not only look good, but also feel good to use and help create memorable
        and enjoyable experiences for users.
      </span>

      {/* Currently Reading */}
      <span className=" mt-[24px] ml-0 mx-auto ">
        <CurrentlyReading
          BookName="The Design of Everyday Things"
          BookImage={book}
        />
      </span>
    </section>
  );
};

export default HeroSection;
