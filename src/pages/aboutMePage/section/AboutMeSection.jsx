import { useNavigate } from "react-router-dom";
import profile3 from "../../../assets/image/about/aboutMe/profile3.webp";
import MyButton from "../../../components/ui/MyButton";
import camera from "../../../assets/svg/camera.svg";
import SectionTitle from "../../../components/ui/SectionTitle";

const AboutMeSection = () => {
  const navigate = useNavigate();

  return (
    <section>
      <SectionTitle title="Hi, I'm Kiran & I'm a Product Designer." />
      <div className="relative ">
        <a
          href="https://www.instagram.com/bastola_kapil/"
          className="flex gap-[16px] items-center absolute right-[24px] bottom-[24px] scale-75  md:scale-100"
        >
          <img src={camera} alt="arrow1" className=" h-[24px]" />
          <span className="callout text-gray-200">@bastola_kapil</span>
        </a>

        <img
          src={profile3}
          alt="kiran thumbnail"
          className="w-full rounded-[32px]  "
          loading="eager"
        />
      </div>

      <div className=" flex flex-col gap-[32px] mt-[32px]  text-center md:text-left tagline">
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
          As a product designer, I craft the interface that will delight your
          user experience. Whether it's a complex flow, I will balance the
          functionality and aesthetics. Let's work together to combine your
          vision and my expertise to build products people love.
        </p>
      </div>
      <div className="flex flex-row mt-[32px] gap-[16px]">
        <MyButton
          type="secondarybutton"
          onClick={() => window.open("https://read.cv/kiranbanstola", "_blank")}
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
