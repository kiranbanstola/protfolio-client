import PageView from "../../components/pageView/PageView";
import HeroSection from "./section/HeroSection";
// import RecentProjectSection from "./section/RecentProjectSection";
import MessageSection from "./section/MessageSection";
import BlogSection from "./section/BlogSection";
import ReviewSection from "./section/ReviewSection";
import ImageScroll from "../../components/ui/ImageScroll";

import image1 from "../../assets/image/work/booklifter.png";
import image2 from "../../assets/image/work/edgetracker.png";
import image3 from "../../assets/image/work/everestbuzz.png";
import image4 from "../../assets/image/work/homestay.png";
import image5 from "../../assets/image/work/meropadhai.png";
import image6 from "../../assets/image/work/restroX.png";
import image7 from "../../assets/image/work/trippybug.png";
import image8 from "../../assets/image/work/booklifter.png";
import image9 from "../../assets/image/work/edgetracker.png";
import image10 from "../../assets/image/work/everestbuzz.png";
import image11 from "../../assets/image/work/homestay.png";
import image12 from "../../assets/image/work/meropadhai.png";
import image13 from "../../assets/image/work/restroX.png";
import image14 from "../../assets/image/work/trippybug.png";

const HomePage = () => {
  const imagesLeft = [
    image1,
    image2,
    image3,
    image4,
    image5,
    image6,
    image7,
    image8,
    image9,
    image10,
    image11,
    image12,
    image13,
    image14,
  ];
  const imagesRight = [
    image1,
    image2,
    image3,
    image4,
    image5,
    image6,
    image7,
    image8,
    image9,
    image10,
    image11,
    image12,
    image13,
    image14,
  ];

  return (
    <div className="my-[120px] ">
      <PageView>
        <HeroSection />
        <MessageSection />
      </PageView>

      <ImageScroll imagesLeft={imagesLeft} imagesRight={imagesRight} />
      <PageView>
        {/* <RecentProjectSection /> */}
        <ReviewSection />
        <BlogSection />
      </PageView>
    </div>
  );
};

export default HomePage;
