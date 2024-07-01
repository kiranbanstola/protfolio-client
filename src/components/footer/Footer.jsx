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
    <div className=" w-full lg:p-16 md:p-12 sm:p-8 p-6   ">
      <section className="bg-neutral-100 flex flex-col gap-8 mg:gap-10 rounded-[60px] md:rounded-[120px] p-12 md:p-32 ">
        {/* Contact Me Setion */}
        <section className=" flex flex-col text-center   gap-8 ">
          <p className="display-one leading-[100%] text-neutral-900 ">
            Let's make something great together.
          </p>
          <p className="tagline text-neutral-600 flex flex-col md:flex-row items-center gap-4 justify-center">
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
        <section className="flex flex-col text-center md:mt-32  gap-8">
          <div className="heading-four uppercase text-content-tertiary">
            Say Hello!
          </div>
          <div className="flex flex-col items-center justify-center mt-4 gap-6 md:gap-12 md:flex-row">
            {followLinks.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="heading-one text-neutral-900 hover:underline"
              >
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
          designed and built myself. updated 20th April, 2024.
        </p>
      </section>
    </div>
  );
};

export default Footer;
