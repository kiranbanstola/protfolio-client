import PageView from "../../components/pageView/PageView";
import ItemCart from "../../components/ui/ItemCart";
import loginmobile from "../../assets/image/shop/loginmobile.png";
import iphone14screen from "../../assets/image/shop/iphone14mockup.png";
import protfolio from "../../assets/image/shop/protfolio.png";
import loginweb from "../../assets/image/shop/loginweb.png";

const Shop = () => {
  return (
    <PageView>
      <div className="text-left py-[64px]  ">
        <span className="text-brand-main caption-one">Shop.</span>
        <br />
        <span className="flex gap-[16px] heading-one text-neutral-800">
          Buy Resources Helpful for you
        </span>
        <div className=" text-center md:text-left  justify-start body-one text-neutral-600">
          Sharing and writing about my thoughts and tutorials on design,
          development, case studies, and personal life.
        </div>
      </div>
      <div className="grid grid-rows  sm:grid-cols-2 lg:grid-cols-3 gap-[24px]">
        <ItemCart
          imglink={iphone14screen}
          imgalt="iphone 14 mockup"
          title="iPhone 14 Mockup in Figma"
          productlink="https://www.figma.com/community/file/1156219938430013840"
          amount="Free"
          download="1.5k"
        />
        <ItemCart
          imglink={loginmobile}
          imgalt="Login Screen for Mobile"
          title="Figma Design for login screen in mobile"
          productlink="https://www.figma.com/community/file/1123832309722458855"
          amount="Free"
          download="1.4k"
        />
        <ItemCart
          imglink={loginweb}
          imgalt="Login Screen for Web"
          title="Figma Design for login screen in web"
          productlink="https://www.figma.com/community/file/1127692152903259483"
          amount="Free"
          download="435"
        />
        <ItemCart
          imglink={protfolio}
          imgalt="Website Design"
          title="Single Page Protfolio Website"
          productlink="https://www.figma.com/community/file/1189609659019562411"
          amount="Free"
          download="137"
        />
      </div>
    </PageView>
  );
};

export default Shop;
