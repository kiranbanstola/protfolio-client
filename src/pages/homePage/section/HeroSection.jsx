// import MouseHover from "../../../components/ui/mouseHover/MouseHover";
const HeroSection = () => {
  return (
    <section className=" flex flex-col w-full mb-[240px]  gap-[32px] ">
      {/* <MouseHover /> */}
      {/* <span className="display-main text-neutral-900 text-center">
        Empathize on Building <span className="textbg1">User-Centric</span>{" "}
        Experience.
      </span> */}
      <span className="display-main text-neutral-900 text-center">
        Building <span className="textbg1">User-Centric</span> Experience.
      </span>
      <span className="flex flex-col gap-[24px] ">
        <div className="tagline  text-neutral-800 text-center w-3/4 mx-auto">
          I'm Kiran, Product Designer creating seamless mobile and web
          experiences, prioritizing user needs, and keeping their needs at the
          center.
        </div>
        <div className="tagline  w-full text-center text-neutral-600 ">
          Currently at{" "}
          <a
            href="https://clinchtech.net/"
            className="underline text-neutral-800"
          >
            ClinchTech
          </a>
          , Previoulsy at{" "}
          <a
            href="https://www.blacktech.com.np/"
            className="underline text-neutral-800"
          >
            BlackTech.
          </a>
        </div>
        <a href="/contact" className="flex justify-center w-full relative ">
          <button className="flex items-center card-24 rounded-full px-[16px] relative py-[8px]  gap-[8px] w-fit body-one btn_glow_hover focus-within:scale-95 transition-all duration-300 ">
            <div className="h-[8px] w-[8px] rounded-full bg-[#499557]  "></div>
            Open to work.
          </button>
        </a>
      </span>
    </section>
  );
};

export default HeroSection;
