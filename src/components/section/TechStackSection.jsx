import PageView from "../pageView/PageView";
import TechStackCard from "../ui/TechStackCard";
import monitor from "../../assets/image/techstack/monitor.png";
import mouse from "../../assets/image/techstack/mouse.png";
import ear1 from "../../assets/image/techstack/ear1.png";
import laptop from "../../assets/image/techstack/laptop.png";
import {
  IconDeviceDesktop,
  IconDeviceAirpods,
  IconMouse2,
  IconDeviceLaptop,
} from "@tabler/icons-react";

const TechStackSection = () => {
  return (
    <PageView>
      <div className="text-left py-[64px] ">
        <span className="text-brand-main caption-one ">Tech Stack.</span>
        <p className="heading-one text-neutral-800">
          Technology I Use for Designing.
        </p>
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-[32px]">
        <TechStackCard
          icon={<IconDeviceLaptop />}
          title="Dell 7559"
          image={laptop}
        />
        <TechStackCard
          icon={<IconDeviceDesktop />}
          title="Benq PD2705U"
          image={monitor}
        />
        <TechStackCard
          icon={<IconMouse2 />}
          title="Fantech X9 Thor"
          image={mouse}
        />
        <TechStackCard
          icon={<IconDeviceAirpods />}
          title="Nothing Ear(1)"
          image={ear1}
        />
      </div>
    </PageView>
  );
};

export default TechStackSection;
