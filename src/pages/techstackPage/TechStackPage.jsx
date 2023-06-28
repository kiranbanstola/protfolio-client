import figma from "../../assets/image//about/techStack/figma.png";
import notion from "../../assets/image//about/techStack/notion.png";
import figjam from "../../assets/image//about/techStack/figjam.png";
import slack from "../../assets/image//about/techStack/slack.svg";
import discord from "../../assets/image//about/techStack/discord.svg";
import spotify from "../../assets/image//about/techStack/spotify.png";
import PageView from "../../components/pageView/PageView";
import TechStackCard from "../../components/ui/TechStackCard";
import SectionTitle from "../../components/ui/SectionTitle";

const TechStackPage = () => {
  const pillsData = [
    { id: "1", text: "Design", color: "red" },
    { id: "2", text: "Documentation", color: "yellow" },
    { id: "3", text: "Productivity", color: "green" },
    { id: "4", text: "Communication", color: "blue" },
    { id: "5", text: "Entertainment", color: "orange" },
  ];
  return (
    <PageView>
      <SectionTitle
        title="Tech Stack"
        description="The apps I use for designing, managing, and staying productive or having fun..."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-2 grid-cols-1 gap-[32px]">
        <TechStackCard
          icon={figma}
          title="Figma"
          pillsData={pillsData.filter((element) => element.id === "1")}
          description="My go-to design app is Figma where i handle all aspects of design, including interface strategy and interface creation."
        />
        <TechStackCard
          icon={figjam}
          title="FigJam"
          pillsData={pillsData.filter((element) => element.id === "2")}
          description="Participate in brainstorming sessions, flowcharts, and collaborative projects by contributing ideas on the whiteboard."
        />
        <TechStackCard
          icon={notion}
          title="Notion"
          pillsData={pillsData.filter((element) => element.id === "3")}
          description="All-in-one workspace that helps me and my teams organize, collaborate, and manage their tasks, projects, and knowledge efficiently."
        />
        <TechStackCard
          icon={spotify}
          title="Spotify"
          pillsData={pillsData.filter((element) => element.id === "5")}
          description="No explanation needed. A gift from Sweden which offers the best music recommendation app as well as podcast place."
        />
        <TechStackCard
          icon={slack}
          title="Slack"
          pillsData={pillsData.filter((element) => element.id === "4")}
          description="Slack brings team communication and collaboration into one place so that I can get more work done."
        />
        <TechStackCard
          icon={discord}
          title="Discord"
          pillsData={pillsData.filter((element) => element.id === "4")}
          description="Exceptional communication platform that excels in both voice and text chat functionalities with user-friendly interface."
        />
      </div>
    </PageView>
  );
};

export default TechStackPage;
