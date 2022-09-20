const ProjectDone = ({
  imageUrl,
  alt,
  projectName,
  myRole,
  time,
  platform,
}) => {
  return (
    <div className="p-4 rounded-xl shadow-md">
      <img src={imageUrl} alt="" className="rounded-2xl" />
      <div>{projectName}</div>
      <div>
        {myRole} | {time}
      </div>
    </div>
  );
};

export default ProjectDone;
