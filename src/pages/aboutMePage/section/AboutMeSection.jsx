import { useNavigate } from "react-router-dom";
import profile3 from "../../../assets/image/about/aboutMe/profile3.webp";
import MyButton from "../../../components/ui/MyButton";
import SectionTitle from "../../../components/ui/SectionTitle";

const AboutMeSection = () => {
  const navigate = useNavigate();

  return (
    <section>
      <SectionTitle title="Hey!👋 I'm Kiran, a Product Designer." />
      <div className="flex flex-col gap-[16px] ">
        <img
          src={profile3}
          alt="kiran thumbnail"
          className="w-full rounded-[32px]  "
          loading="lazy"
        />
        <div className="flex flex-row body-two  justify-end gap-[8px]">
          <div className=" text-content-tertiary">Captured by</div>
          <a
            href="https://www.instagram.com/bastola_kapil/"
            className="highlight text-content-primary"
            target="_blank"
            rel="noreferrer"
          >
            Kapil Banstola
          </a>
        </div>
      </div>

      <div className=" flex flex-col gap-[32px] mt-[32px]  text-left tagline text-content-secondary">
        <p>
          Based in Nepal. 👨‍💻 I've been crafting digital experiences that delight
          users for <span className="highlight">over 2 years now</span>. 🤩
          Eager to take on new challenges and expand my skills. I love tackling
          complex design problems and applying creative solutions. I live for
          those 🌈 "Aha!" moments when design clicks not just aesthetically but
          also functionally.
        </p>
        <p>
          My passion ignited in college when I taught myself the basics of 🎨
          wireframing, prototyping, and interface design. At{" "}
          <span className="highlight">BlackTech,</span> I honed my skills in
          designing diverse projects and leveled up fast.{" "}
          <span className="highlight">Google's UX Course</span> expanded my 👁️‍🗨️
          perspective beyond interfaces to complete user experiences. Now, I 💡
          solve problems at <span className="highlight">Clinch Tech</span> by
          digging into user and business needs.
        </p>
        <p>
          I love when design, engineering, and product teams come 🤝 together to
          build creative solutions with heart. If you need help designing an
          inclusive digital product, 👋 let's connect!
        </p>
        {/* <p>
          Based on Nepal. I've been crafting interfaces for over 2 years now.
          Eager to take on new challenges to further expand my skillset and
          experience. I enjoy tackling complex design problems & applying
          creative solutions by collaborating with teams from designing,
          development, and marketing to create products that satisfy business
          needs.
        </p> */}
        {/* <p>
          As a student of Computer Science and Technology. During my
          undergraduate years, the concept of UI/UX fascinated me, given my
          interest in design. I started my journey towards UI by watching a
          couple of videos. This exploration led me to discover wireframing and
          prototyping. After learning it I started crafting interfaces and
          started the Daily UI challenge. It helped me develop my skills in
          UI/UX. I started my professional journey when I joined BlackTech. This
          role me the privilege to work on a diversity of projects. I honed my
          interface design skills, refining them further. I have also pursued
          the Google UX Course, which helped me focus on the UX side rather than
          user interfaces. I then joined Clinch Tech. Here I integrate
          requirements and design principles to solve user needs. I make a
          concerted effort to understand client needs and pain points. Using
          their insights, I take an iterative, user-focused approach to product
          design. After this, it's about the creativity of the UI. These
          experiences shaped my user-centric, iterative approach to product
          design.
        </p> */}
      </div>
      <div className="flex flex-row mt-[32px] gap-[16px]">
        <MyButton
          type="secondarybutton"
          // onClick={() => window.open("https://read.cv/kiranbanstola", "_blank")}
          onClick={() =>
            window.open(
              "https://drive.google.com/file/d/1tQSOC2EpEo3VrcdCEvt25tSOK_O6iG5E/view?usp=sharing",
              "_blank"
            )
          }
        >
          View Resume
        </MyButton>
        <MyButton type="primarybutton" onClick={() => navigate("/contact")}>
          Let's Connect
        </MyButton>
      </div>
    </section>
  );
};

export default AboutMeSection;
