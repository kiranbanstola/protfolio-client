import PageView from "../../components/pageView/PageView";
import Buymecoffee from "../../components/ui/Buymecoffee";
import ResourcesCard from "../../components/ui/ResourcesCard";
import loginmobile from "../../assets/image/shop/loginmobile.png";
import loginweb from "../../assets/image/shop/loginweb.png";
import iphone14screen from "../../assets/image/shop/iphone14mockup.png";
import stickynotes from "../../assets/image/shop/stickynotes.png";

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
        <div className="grid grid-rows lg:grid-cols-3 md:grid-cols-2   gap-[24px]">
          <ResourcesCard
            imglink={loginmobile}
            imgalt="Login Screen for Mobile"
            title="Mobile Login Flow"
            productlink="https://www.figma.com/community/file/1123832309722458855"
            ptext="3200+ downloads"
            pcolor="dark"
            ctalabel="Get it Now"
          />
          <ResourcesCard
            imglink={iphone14screen}
            imgalt="iphone 14 mockup"
            title="iPhone 14 Mockup in Figma"
            productlink="https://www.figma.com/community/file/1156219938430013840"
            ptext="2800+ downloads"
            pcolor="dark"
            ctalabel="Get it Now"
          />
          <ResourcesCard
            imglink={loginweb}
            imgalt="Web Login Screen"
            title="Website Login Flow"
            productlink="https://www.figma.com/community/file/1127692152903259483"
            ptext="700+ downloads"
            pcolor="dark"
            ctalabel="Get it Now"
          />
          <ResourcesCard
            imglink={stickynotes}
            imgalt="Sticky Note"
            title="Sticky Notes"
            productlink="https://www.figma.com/community/file/1213755320297965296"
            ptext="400+ downloads"
            pcolor="dark"
            ctalabel="Get it Now"
          />
        </div>
      </section>

      <div className="mt-[32px]">
        <Buymecoffee label="Like the resources? You can support me." />
      </div>
    </PageView>
  );
};

export default ResourcesPage;
