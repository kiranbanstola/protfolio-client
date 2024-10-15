import wrap1 from "../../assets/svg/imessage/wrap1.svg";
import wrap2 from "../../assets/svg/imessage/wrap2.svg";
import linkedin from "../../assets/image/footer/linkedIn.svg";
import figma from "../../assets/image/footer/figma.svg";
import instagram from "../../assets/image/footer/instagram.svg";
import layers from "../../assets/image/footer/layers.svg";
import x from "../../assets/image/footer/x.svg";

const followLinks = [
  {
    id: "linkedin",
    name: "LinkedIn",
    image: linkedin,
    rotate: "8",
    link: "https://www.linkedin.com/in/kiranbanstola",
  },
  {
    id: "figma",
    name: "Figma",
    image: figma,
    rotate: "-6",
    link: "https://www.figma.com/@kiranbanstola",
  },
  {
    id: "instagram",
    name: "Instagram",
    image: instagram,
    rotate: "4",
    link: "https://www.instagram.com/design.kiran/",
  },
  {
    id: "x",
    name: "X (Twitter)",
    image: x,
    rotate: "-8",
    link: "https://twitter.com/kiranbanstola",
  },
  {
    id: "layers",
    name: "Layers",
    image: layers,
    rotate: "6",
    link: "https://layers.to/kiranbanstola",
  },
];

const Footer = () => {
  return (
    <div className=" w-full lg:p-16 md:p-12 sm:p-8 p-6   ">
      <section className="flex flex-col gap-8 mg:gap-10 p-12 md:p-32 ">
        <section className="flex flex-col w-full items-center justify-center -space-y-4">
          <span>
            <div className="bubblewrapper1 -rotate-[4deg] flex flex-col relative  rounded-[40px]">
              <p className="heading-two">
                Let's make something great together.
              </p>
              <img
                src={wrap1}
                className="h-10 absolute right-0 bottom-0"
                alt=""
              />
            </div>
          </span>
          <span>
            <div className="bubblewrapper1 -rotate-[1deg] relative rounded-[40px]">
              <p className="heading-three">Have a project? Want to talk?</p>
              <img
                src={wrap1}
                className="h-10 absolute right-0 bottom-0"
                alt=""
              />
            </div>
          </span>
          <span
            onClick={() => (window.location = "mailto:hi@kiranbanstola.com")}
          >
            <div className="bubblewrapper2 rotate-[-6deg] rounded-[40px] relative cursor-pointer">
              <p className="tagline">Say hi@kiranbanstola.com</p>
              <img
                src={wrap2}
                className="h-10 absolute left-0 bottom-0"
                alt=""
              />
            </div>
          </span>
        </section>

        {/* Follow Me Setion */}
        <section className="flex flex-col text-center md:mt-32  gap-8">
          <div className="heading-four uppercase text-content-tertiary">
            Find Me Online
          </div>
          <div className="flex flex-col items-center justify-center mt-4 gap-6 md:gap-12 md:flex-row">
            {followLinks.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="group body-one text-center flex flex-col gap-2 text-neutral-900 hover:underline"
                style={{
                  transform: `rotate(${parseInt(item.rotate) || 0}deg)`,
                }}
              >
                <div className=" p-5 bg-white group-hover:bg-slate-50 border-2 border-slate-200 rounded-3xl h-20 w-20 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="group-hover:scale-110 transition ease-in-out duration-[300ms]"
                  />
                </div>
                {item.name}
              </a>
            ))}
          </div>
        </section>
      </section>
      {/* Copyright */}
      <section className=" w-full mt-32 mb-32 flex flex-col md:flex-row justify-between  text-neutral-600 body-one ">
        <p className=" text-center md:text-left">
          © 2024 Kiran Banstola. All Right Reserved
        </p>
        <p className="text-center md:text-right">
          designed and built myself. updated 15th October, 2024.
        </p>
      </section>
    </div>
  );
};

export default Footer;
