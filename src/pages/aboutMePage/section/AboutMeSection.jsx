import { useNavigate } from "react-router-dom";
// import profile3 from "../../../assets/image/about/profile3.webp";
import MyButton from "../../../components/ui/MyButton";
import SectionTitle from "../../../components/ui/SectionTitle";

const AboutMeSection = ({ pathname, isOpened }) => {
  const navigate = useNavigate();

  return (
    <section>
      <SectionTitle
        title="Hey!👋 I'm Kiran, a Product Designer."
        description={` I live for
          those "Aha!" moments when design clicks not just aesthetically but
          also functionally.`}
      />
      {/* <div className="flex flex-col gap-[16px] ">
        <img
          src={profile3}
          alt="kiran thumbnail"
          className="w-full aspect-[21/9] object-cover rounded-[32px]  "
          loading="lazy"
        />
        <div className="flex flex-row body-two  justify-end gap-[8px]">
          <div className=" text-content-tertiary">Captured by</div>
          <a
            href="https://www.instagram.com/bastola_kapil/"
            className="highlight text-charcoal_grey-900"
            target="_blank"
            rel="noreferrer"
          >
            Kapil Banstola
          </a>
        </div>
      </div> */}

      <div className=" flex flex-col gap-[32px] mt-[32px]  text-left tagline text-charcoal_grey-600">
        <p>
          Based in Nepal. 👨‍💻 I've been crafting digital experiences that delight
          users for <span className="highlight">over 2 years now</span>. 🤩
          Eager to take on new challenges and expand my skills. I love tackling
          complex design problems and applying creative solutions.
        </p>

        <p>
          I love when design, engineering, and product teams come 🤝 together to
          build creative solutions with heart. If you need help designing an
          inclusive digital product, 👋 let's connect!
        </p>
      </div>
      <div className="flex flex-row mt-[32px] gap-[16px] w-full">
        <MyButton
          className="w-full text-center"
          type="secondarybutton"
          onClick={() =>
            window.open(
              "https://drive.google.com/file/d/1tQSOC2EpEo3VrcdCEvt25tSOK_O6iG5E/view?usp=sharing",
              "_blank"
            )
          }
        >
          View Resume
        </MyButton>
        <MyButton
          className="w-full text-center"
          type="primarybutton"
          onClick={() => navigate("/contact")}
        >
          Let's Connect
        </MyButton>
      </div>
    </section>
  );
};

export default AboutMeSection;
