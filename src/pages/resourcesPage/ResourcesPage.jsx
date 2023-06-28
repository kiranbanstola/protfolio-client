import PageView from "../../components/pageView/PageView";
// import Buymecoffee from "../../components/ui/Buymecoffee";
import ResourcesCard from "../../components/ui/ResourcesCard";
import loginmobile from "../../assets/image/shop/loginmobile.png";
import iphone14screen from "../../assets/image/shop/iphone14mockup.png";
import SectionTitle from "../../components/ui/SectionTitle";

const ResourcesPage = () => {
  return (
    <PageView>
      {/* <section>
        <SectionTitle
          title="Prototypes and Experiments"
          description="In my free time, I enjoy investigating novel interactions and prototyping methods. Keep checking back because I'll be uploading more soon.👇"
        />
      </section> */}

      <section>
        <SectionTitle
          title="Resources Helpful for you"
          description="Sharing the files that will be helpful for you."
        />
        <div className="grid grid-rows sm:grid-cols-2 lg:grid-cols-3  gap-[24px]">
          <ResourcesCard
            imglink={iphone14screen}
            imgalt="iphone 14 mockup"
            title="iPhone 14 Mockup in Figma"
            productlink="https://www.figma.com/community/file/1156219938430013840"
            download="2.1k"
          />
          <ResourcesCard
            imglink={loginmobile}
            imgalt="Login Screen for Mobile"
            title="Figma Design for login screen in mobile"
            productlink="https://www.figma.com/community/file/1123832309722458855"
            download="2.3k"
          />
        </div>
      </section>

      {/* <div className="mt-[32px]">
        <Buymecoffee label="Like the resources? You can support me." />
      </div> */}
    </PageView>
  );
};

export default ResourcesPage;
