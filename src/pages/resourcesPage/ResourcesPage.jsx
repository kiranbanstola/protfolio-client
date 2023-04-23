import PageView from "../../components/pageView/PageView";
// import Buymecoffee from "../../components/ui/Buymecoffee";
import ResourcesCard from "../../components/ui/ResourcesCard";
import loginmobile from "../../assets/image/shop/loginmobile.png";
import iphone14screen from "../../assets/image/shop/iphone14mockup.png";

const ResourcesPage = () => {
  return (
    <PageView>
      <div className="text-left py-[64px]">
        <span className="text-brand-main caption-one">Resources.</span>
        <br />
        <span className="flex gap-[16px] heading-one text-neutral-800">
          Get Resources Helpful for you
        </span>
        <div className=" text-center md:text-left justify-start body-one text-neutral-600">
          Sharing the files that will be helpful for you.
        </div>
      </div>
      <div className="grid grid-rows sm:grid-cols-2 lg:grid-cols-3  gap-[24px]">
        <ResourcesCard
          imglink={iphone14screen}
          imgalt="iphone 14 mockup"
          title="iPhone 14 Mockup in Figma"
          productlink="https://www.figma.com/community/file/1156219938430013840"
          download="1.7k"
        />
        <ResourcesCard
          imglink={loginmobile}
          imgalt="Login Screen for Mobile"
          title="Figma Design for login screen in mobile"
          productlink="https://www.figma.com/community/file/1123832309722458855"
          download="1.7k"
        />
      </div>
      {/* <div className="mt-[32px]">
        <Buymecoffee label="Like the resources? You can support me." />
      </div> */}
    </PageView>
  );
};

export default ResourcesPage;
