import PageView from "../../components/pageView/PageView";
import HeroSection from "./section/HeroSection";
import MessageSection from "./section/MessageSection";
import RecentProjectSection from "./section/RecentProjectSection";
import BlogSection from "./section/BlogSection";
import ReviewSection from "./section/ReviewSection";
import FactSection from "./section/FactSection";

const HomePage = () => {
  return (
    <div className="my-[120px] relative">
      <PageView>
        <HeroSection />
        <MessageSection />
        <RecentProjectSection />
        <ReviewSection />
        <BlogSection />
        <FactSection />
      </PageView>
    </div>
  );
};

export default HomePage;
