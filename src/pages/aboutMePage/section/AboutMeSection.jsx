import profile from "../../../assets/image/about/aboutimage.png";
import blacktech from "../../../assets/image/about/blacktechimage.png";
import yetilabs from "../../../assets/image/about/yetlilabs.png";
import presentation from "../../../assets/image/about/presentation.png";
import MyButton from "../../../components/ui/MyButton";
import LinkedinIcon from "../../../assets/svg/LinkedinIcon.svg";
import { Chats, FilePdf } from "@phosphor-icons/react";

const AboutMeSection = () => {
  return (
    <section className="max-w-[620px] mx-auto flex flex-col gap-8 mt-20 text-center">
      <p className=" display-one">Hey!👋</p>
      <p className="text-4xl font-reboundsemibold  ">
        It’s nice to meet you — I’m Kiran.
      </p>

      <p className="tagline text-neutral-600">
        I live for those "Aha!" moments when design clicks not just
        aesthetically but also functionally and impactful.
      </p>
      <img
        src={profile}
        alt="kiran thumbnail"
        loading="lazy"
        className=" drop-shadow-2xl "
      />

      <div className=" flex flex-col gap-8 mt-8  text-left tagline text-neutral-600">
        <p className="heading-three text-neutral-900">
          MORE ABOUT ME AND HOW I GOT INTO THIS (1 min read)
        </p>
        <p>
          With an interest in Tech and Design,{" "}
          <span className="texthighlight">
            I was curious about how things work.
          </span>
          I started learning from YouTube and did some freelance Graphics design
          and some Logos (Yes, by just tweaking some fonts).
        </p>
        <p>
          {/* Later On, I got to know about UI. That day, I was awake till 3 AM
          exploring it, which made me realize that it was the best way to
          connect and make an impactful design that solves the problem. Later
          that year,{" "} */}
          <span className="texthighlight">
            I started my journey as an Intern @blacktech as UI Design.
          </span>
        </p>
        <img
          src={blacktech}
          alt="kiran thumbnail"
          loading="lazy"
          className=" drop-shadow-2xl "
        />
        {/* <p>
          I didn't have a Portfolio till 2022 (I mean a proper website to
          showcase my works, Coming Soon Page for three months). Then my friend
          encouraged me to have the portfolio and made the landing page for me
          (Landing page with the portrait and a cool effect).
        </p> */}
        <p>
          After looking for a bunch of websites, I started to code myself (not
          professionally, but yeah). Still trying my best to connect with the
          users.
        </p>
        <p>
          So yeah, as a designer, you must know coding, which is a plus point
          knowing how the code works.
        </p>
        <img
          src={presentation}
          alt="kiran thumbnail"
          loading="lazy"
          className=" drop-shadow-2xl "
        />
        <p>
          With Experience{" "}
          <span className="texthighlight">
            working for 9+ Products (Only three products have succeeded,
            products that have made an impact on users).
          </span>{" "}
          I have worked on B2B and B2C products, from changing the content to
          designing large-scale SAAS applications with a proper Design System.
        </p>
        <p>
          During this time, I have been a team player with Developer,
          Stakeholder, and Project Owner.
        </p>
        <img
          src={yetilabs}
          alt="kiran thumbnail"
          loading="lazy"
          className=" drop-shadow-2xl "
        />
        <p>
          After realizing the potential for personal growth, I decided that
          working for a product-based company would allow me to make a
          meaningful impact and explore various design possibilities.
        </p>
        <p>
          Currently, I am working remotely as a Product Designer for a
          Australian-Based company on an Property Management System.
        </p>
        <p>
          I am active on LinkedIn. You can connect with me for more updates and
          also if you need help regarding Interface Design, 👋 let's connect!
        </p>
        {/* <p>
          If you are still reading through... Here’s more about me. Momo is my
          favorite food. I was born in the city of temples - Kathmandu, Nepal
          where you can encounter perfectly organized chaos and overwhelming
          charismatic culture. When I was a kid, I believed I would become a
          pilot one day, but I ended up being a designer. I like hiking and
          going on long treks; I have roamed a lot of trekking & hiking routes
          in Nepal. As of now, I’m writing these words while sitting at a desk
          in Philadelphia. And BTW, if you came this far reading all these
          words, we should be friends. I am active on LinkedIn . You can also
          hit me on Instagram or any other social media with the username
          @bishaller. And thanks for being here.
        </p> */}
      </div>
      <div className="flex flex-row mt-8 gap-4 w-full justify-center">
        <MyButton
          className="px-2 py-2"
          type="secondarybutton"
          link="https://www.linkedin.com/in/kiranbanstola/"
        >
          <img src={LinkedinIcon} className="w-9" alt="" />
        </MyButton>

        <MyButton
          type="secondarybutton"
          text="Look Resume"
          link="https://drive.google.com/file/d/1gl8U04fCfqpWICN4OPQug2PO-X4FsuI4/view?usp=sharing"
          icon={<FilePdf size={24} />}
        />
        <MyButton
          type="primarybutton"
          text="Get in Touch"
          link="/contact"
          icon={<Chats size={24} />}
        />
      </div>
    </section>
  );
};

export default AboutMeSection;
