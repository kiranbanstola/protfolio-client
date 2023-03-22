import PageView from "../../components/pageView/PageView";
import HeroSection from "./section/HeroSection";
import RecentProjectSection from "./section/RecentProjectSection";
import BlogSection from "./section/BlogSection";
import ReviewSection from "./section/ReviewSection";

const HomePage = () => {
  return (
    <div className="my-[120px] relative">
      <PageView>
        <HeroSection />
        <RecentProjectSection />
        <BlogSection />
        <ReviewSection />
      </PageView>
    </div>
  );
};

export default HomePage;
