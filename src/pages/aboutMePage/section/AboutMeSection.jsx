import { useNavigate } from "react-router-dom";
import profile3 from "../../../assets/image/about/aboutMe/profile3.webp";
import MyButton from "../../../components/ui/MyButton";
import SectionTitle from "../../../components/ui/SectionTitle";

const AboutMeSection = () => {
  const navigate = useNavigate();

  return (
    <section>
      <SectionTitle title="Hi, I'm Kiran & I'm a Product Designer." />
      <div className="flex flex-col gap-[16px] ">
        <img
          src={profile3}
          alt="kiran thumbnail"
          className="w-full rounded-[32px]  "
          loading="lazy"
        />
        <div className="flex flex-row  justify-end gap-[8px]">
          <div className="body-two text-content-tertiary">Captured by</div>
          <a
            href="https://www.instagram.com/bastola_kapil/"
            className="underline body-two font-avertasemibold text-content-primary"
            target="_blank"
            rel="noreferrer"
          >
            Kapil Banstola
          </a>
        </div>
      </div>

      <div className=" flex flex-col gap-[32px] mt-[32px]  text-center md:text-left tagline text-content-secondary">
        <p>
          Based on Nepal. I've been crafting interfaces for over 2 years now. I
          was always amazed by how technology can bring people closer together
          and improve our lives. It's remarkable!
        </p>
        <p>
          As a student of Computer Science and Technology. During my
          undergraduate years, the concept of UI/UX fascinated me, given my
          interest in design. I started my journey towards UI by watching a
          couple of videos. This exploration led me to discover wireframing and
          prototyping. After learning it I started crafting interfaces and
          started the Daily UI challenge. It helped me develop my skills in
          UI/UX.
        </p>
        <p>
          I started my professional journey when I joined BlackTech. This role
          me the privilege to work on a diversity of projects like RestroX, Book
          Lifter, and TrippyBug. I honed my interface design skills, refining
          them further.
        </p>
        <p>
          I have also pursued the Google UX Course, which helped me focus on the
          UX side rather than user interfaces.
        </p>
        <p>
          I then joined Clinch Tech. Here I integrate requirements and design
          principles to solve user needs. I make a concerted effort to
          understand client needs and pain points. Using their insights, I take
          an iterative, user-focused approach to product design. After this,
          it's about the creativity of the UI. These experiences shaped my
          user-centric, iterative approach to product design.
        </p>
        {/* <p>
          What sets me apart is my ability to balance usability and aesthetics
          in digital products. Blending empathy, creativity and analytical
          skills, I create experiences that are useful, intuitive and visually
          engaging. Whether simplifying complex flows or elevating brand
          identity, I craft elegant solutions tailored to business goals and
          user needs.
        </p> */}
        <p>
          As a product designer, Eager to take on new challenges to further
          expand my skillset and experience. I enjoy tackling complex design
          problems & applying creative solutions by collaborating with teams
          from designing, development, and marketing to create products that
          satisfy business needs.
        </p>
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
