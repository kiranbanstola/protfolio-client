import MyButton from "../ui/MyButton";

const followLinks = [
  {
    id: "linkedin",
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/kiranbanstola",
  },
  {
    id: "figma",
    name: "Figma",
    link: "https://www.figma.com/@kiranbanstola",
  },
  {
    id: "instagram",
    name: "Instagram",
    link: "https://www.instagram.com/design.kiran/",
  },
  {
    id: "x",
    name: "X (Twitter)",
    link: "https://twitter.com/kiranbanstola",
  },
];

const Footer = () => {
  return (
    <div className=" w-full lg:p-[64px] md:p-[48px] sm:p-[32px] p-[24px]   ">
      <section className="bg-charcoal_grey-100 flex flex-col gap-[32px] mg:gap-[80px] rounded-[60px] md:rounded-[120px] p-[48px] md:p-[120px] ">
        {/* Contact Me Setion */}
        <section className=" flex flex-col text-center   gap-[32px] ">
          <p className="display-one leading-[100%] text-charcoal_grey-900 ">
            Let's make something great together.
          </p>
          <p className="tagline text-charcoal_grey-600 flex flex-col md:flex-row items-center gap-[16px] justify-center">
            <p>Have a project or want to talk? Say</p>
            <MyButton type="primarybutton">
              <span
                onClick={() =>
                  (window.location = "mailto:hi@kiranbanstola.com")
                }
              >
                hi@kiranbanstola.com
              </span>
            </MyButton>
          </p>
        </section>
        {/* Follow Me Setion */}
        <section className="flex flex-col text-center md:mt-[120px]  gap-[32px]">
          <div className="heading-four uppercase text-content-tertiary">
            Say Hello!
          </div>
          <div className="flex flex-col items-center justify-center mt-[16px] gap-[24px] md:gap-[48px] md:flex-row">
            {followLinks.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="heading-one text-charcoal_grey-900 hover:text-mint_green-500"
              >
                {item.name}
              </a>
            ))}
          </div>
        </section>
      </section>
      {/* Copyright */}
      <section className=" w-full mt-[120px] mb-[120px] flex flex-col md:flex-row justify-between  text-charcoal_grey-600 body-one ">
        <p className=" text-center md:text-left">
          © 2024 Kiran Banstola. All Right Reserved
        </p>
        <p className="text-center md:text-right">
          designed and built myself. updated 20th April, 2024.
        </p>
      </section>
    </div>
  );
};

export default Footer;
