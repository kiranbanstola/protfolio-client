// import MouseHover from "../../../components/ui/mouseHover/MouseHover";
const HeroSection = () => {
  return (
    <section className=" flex flex-col w-full mb-[240px]  gap-[8px]">
      {/* <MouseHover /> */}
      <span className="display-main text-neutral-900">
        Empathize <span className="textbg1">User-Centric</span> Experience.
      </span>
      <span className="flex flex-col gap-[24px]">
        <span className="tagline  text-neutral-800">
          I'm Kiran, Product Designer creating seamless mobile and web
          experiences, prioritizing user needs, and always keeping their needs
          center.
        </span>
        <span className="tagline  text-neutral-600">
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
        </span>
        <a href="/contact">
          <div className="flex items-center card-24 rounded-full px-[16px] py-[8px] gap-[8px] w-fit body-one ">
            <div className="h-[8px] w-[8px] rounded-full bg-[#499557]"></div>
            Open to work.
          </div>
        </a>
      </span>
    </section>
  );
};

export default HeroSection;
