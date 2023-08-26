import PageView from "../../components/pageView/PageView";
import HeroSection from "./section/HeroSection";
import RecentProjectSection from "./section/RecentProjectSection";
import MessageSection from "./section/MessageSection";
import BlogSection from "./section/BlogSection";
import ReviewSection from "./section/ReviewSection";

const HomePage = () => {
  return (
    <div className="my-[120px] ">
      <PageView>
        <HeroSection />
        <MessageSection />
        <RecentProjectSection />
        <ReviewSection />
        <BlogSection />
      </PageView>
    </div>
  );
};

export default HomePage;
