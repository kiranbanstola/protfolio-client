import CustomPortableText from "../../CustomPortableText/CustomPortableText";

const WorkExperience = ({ work }) => {
  return (
    <section className="w-full flex flex-col gap-6">
      <a
        href={work.link}
        target="_blank"
        rel="noreferrer"
        className=" flex flex-row items-center gap-4  max-w-fit"
      >
        <img
          src={work.image.asset.url}
          alt=""
          className="rounded-full h-16 w-16 shadow-[0_12px_35px_-8px_rgba(0,0,0,0.12)] "
        />
        <div className="flex flex-col">
          <div className="flex flex-col md:flex-row gap-2 items-left heading-three text-neutral-900">
            <span>{work.name}</span>{" "}
            <span className="md:block" hidden>
              |
            </span>{" "}
            <span className="heading-three text-neutral-800">{work.role}</span>
          </div>
          <div className="flex flex-row gap-4 items-center heading-three text-neutral-900">
            <span className="body-one text-neutral-600">{work.duration}</span>
          </div>
        </div>
      </a>
      {/* <div>
        <CustomPortableText value={work.description.overview} />
      </div> */}
    </section>
  );
};

export default WorkExperience;
