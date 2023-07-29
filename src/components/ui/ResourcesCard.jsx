import { IconDownload } from "@tabler/icons-react";

const ResourcesCard = ({ productlink, imglink, imgalt, title, download }) => {
  return (
    <a href={productlink} rel="noreferrer" target="_blank">
      <section className="flex flex-col card-16 hoverstate">
        <img src={imglink} alt={imgalt} className="rounded-[16px]" />
        <div className="flex gap-[12px] justify-between items-center p-[16px]">
          <div className="heading-four text-neutral-800">{title}</div>
          <div className="flex gap-[8px]">
            <IconDownload size={24} stroke={1.5} className="text-neutral-600" />
            <div className=" text-neutral-600 body-one "> {download}</div>
          </div>
        </div>
      </section>
    </a>
  );
};

export default ResourcesCard;
