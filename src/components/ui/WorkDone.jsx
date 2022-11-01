import Chip from "./Chip";

const WorkDone = ({
  imageUrl,
  cardBackground,
  alt,
  projectName,
  projectDuration,
  projectSubtitle,
  projectDesc,
  chiplabelList = [],
  platform,
  projectLink,
  linkName,
  linkIcon,
}) => {
  return (
    <div>
      <div className="flex flex-col md:flex-row gap-[16px] items-center">
        <figure
          className="flex place-content-center w-full h-full md:w-3/5 shadow-sm items-center rounded-[16px]"
          style={{ backgroundColor: cardBackground }}
        >
          <img src={imageUrl} alt={alt} className=" p-[60px] h-full" />
        </figure>
        <section className="flex flex-col w-full md:w-2/5 gap-[16px] ">
          <div className="flex justify-between body-2-r items-center">
            <p className="text-secondary-main">{projectName}</p>
            <p className="text-neutral-600">{projectDuration}</p>
          </div>
          <div>
            <p className="heading-2-m text-neutral-800">{projectSubtitle}</p>
            <p className="label-1-low text-neutral-600">{projectDesc}</p>
          </div>
          <div className="flex gap-[8px]">
            {chiplabelList.map((item, i) => (
              <Chip key={i} chiplabel={item} />
            ))}
          </div>
          <div className="label-1-low">{platform}</div>
          <a
            href={projectLink}
            rel="noreferrer"
            target="_blank"
            className="flex gap-[8px] w-fit items-center CTA-small text-secondary-main "
          >
            {linkIcon}
            <u>{linkName}</u>
          </a>
        </section>
      </div>
    </div>
  );
};

export default WorkDone;
