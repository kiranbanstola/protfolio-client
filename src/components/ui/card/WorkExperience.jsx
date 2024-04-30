import CustomPortableText from "../../CustomPortableText/CustomPortableText";

const WorkExperience = ({ work }) => {
  return (
    <section className="w-full flex flex-col gap-[24px]">
      <a
        href={work.link}
        target="_blank"
        rel="noreferrer"
        className=" flex flex-row items-center gap-[16px] max-w-fit"
      >
        <img
          src={work.image.asset.url}
          alt=""
          className="rounded-full h-[64px] w-[64px] shadow-[0_12px_35px_-8px_rgba(0,0,0,0.12)] "
        />
        <div className="flex flex-col">
          <div className="flex flex-col md:flex-row gap-[8px] items-left heading-three text-charcoal_grey-900">
            <span>{work.name}</span>{" "}
            <span className="md:block" hidden>
              |
            </span>{" "}
            <span className="heading-three text-charcoal_grey-800">
              {work.role}
            </span>
          </div>
          <div className="flex flex-row gap-4 items-center heading-three text-charcoal_grey-900">
            <span className="body-one text-charcoal_grey-600">
              {work.duration}
            </span>
          </div>
        </div>
      </a>
      <div>
        <CustomPortableText value={work.description.overview} />
      </div>
    </section>
  );
};

export default WorkExperience;
