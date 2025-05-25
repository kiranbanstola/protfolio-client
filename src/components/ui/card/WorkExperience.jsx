import CustomPortableText from "../../CustomPortableText/CustomPortableText";

const WorkExperience = ({ work }) => {
  return (
    <section className="w-full flex flex-col  gap-8 mb-8">
      <div className=" flex flex-row gap-8 items-center">
        <img
          src={work.image.asset.url}
          alt=""
          className="rounded-full h-16 w-16 shadow-[0_12px_35px_-8px_rgba(0,0,0,0.12)] "
        />
        <div className="flex flex-col">
          <div className="heading-one text-neutral-800">{work.name}</div>
          <div className=" tagline text-neutral-500">{work.duration}</div>
        </div>
      </div>

      <CustomPortableText value={work.description.overview} />
      <hr className="border-2 w-full  border-neutral-100" />
    </section>
  );
};

export default WorkExperience;
