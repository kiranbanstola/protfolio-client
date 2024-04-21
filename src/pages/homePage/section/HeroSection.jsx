import HeroSectionBg from "./HeroSectionBg";
import HeroSectionObjects from "./HeroSectionObjects";

const HeroSection = () => {
  return (
    <section className=" flex flex-col w-full h-screen top-0  z-[50] gap-[32px] bg-gradient-to-b from-mint_green-200/50 to-white ">
      <HeroSectionBg />
      <HeroSectionObjects />
      <section className="flex flex-col max-w-[1160px] items-center justify-center m-auto z-50">
        {/* <span className="display-one text-charcoal_grey-900 text-center uppercase  ">
          Crafting Experience for Human.
        </span> */}
        <span className="display-one lg:text-[180px] leading-[160px] text-charcoal_grey-700/60 text-center uppercase">
          Kiran Banstola
        </span>
        <span className="flex flex-col gap-[24px] ">
          <div className="tagline  text-charcoal_grey-900 text-center w-3/4 mx-auto">
            I'm Kiran, Product Designer creating seamless mobile and web
            experiences, prioritizing user needs.
          </div>
          {/* <div className="tagline  w-full text-center text-content-tertiary ">
          Currently at{" "}
          <a href="https://clinchtech.net/" className="highlight ">
            ClinchTech
          </a>
          , Previoulsy at{" "}
          <a href="https://www.blacktech.com.np/" className="highlight ">
            BlackTech.
          </a>
        </div> */}
          <span className="w-full flex justify-center ">
            <a href="/contact">
              <button className=" bg-base-white flex items-center card-24 rounded-full px-[16px] relative py-[8px]  gap-[8px] w-fit body-one btn_glow_hover focus-within:scale-95 transition-all duration-300 cursor-default hover:cursor-pointer ">
                <span className="h-[8px] w-[8px] rounded-full bg-[#499557]  "></span>
                Open to Work
              </button>
            </a>
          </span>
        </span>
      </section>
    </section>
  );
};

export default HeroSection;
