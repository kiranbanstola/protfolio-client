import PageView from "../pageView/PageView";
// import CardHover from "../ui/cardHover/CardHover";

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
  // Function to handle link visit

  return (
    <div className=" bg-background-default w-full  ">
      <PageView className=" flex flex-col gap-[140px] ">
        {/* Contact Me Setion */}
        <section className="flex flex-col text-center mt-[120px]  gap-[32px] ">
          <p className="display-main leading-[100%] text-primary-main">
            Let's make something great together.
          </p>
          <p className="tagline text-content-secondary">
            Have a project or want to talk? Say{" "}
            <span
              className="highlight cursor-pointer text-content-primary hover:text-content-tertiary"
              onClick={() => (window.location = "mailto:hi@kiranbanstola.com")}
            >
              hi@kiranbanstola.com
            </span>
          </p>
        </section>

        {/* <CardHover></CardHover> */}

        {/* Follow Me Setion */}
        <section className="flex flex-col text-center mt-[120px]  gap-[32px]">
          <div className="heading-four uppercase text-content-tertiary">
            Connect with me
          </div>
          <div className="flex flex-col items-center justify-center mt-[16px] gap-[48px] md:flex-row">
            {followLinks.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="heading-one text-primary-main hover:text-accent-main"
              >
                {item.name}
              </a>
            ))}
          </div>
        </section>

        {/* Copyright */}
        <section className=" w-full mt-[120px] mb-[120px] flex flex-col md:flex-row justify-between  text-content-tertiary body-one ">
          <p className=" text-center md:text-left">
            © 2023 Kiran Banstola. All Right Reserved
          </p>
          <p className="text-center md:text-right">
            designed and built myself. updated 25th November, 2023.
          </p>
        </section>
      </PageView>
    </div>
  );
};

export default Footer;
