const CurrentlyReading = ({ BookImage, BookName }) => {
  return (
    <div className="card-16 mt-[48px] p-[16px]  pr-[140px] flex gap-[24px] relative    ">
      <div className="flex flex-col">
        <span className="body-one text-neutral-800">Currently Reading</span>
        <span className="body-two text-neutral-600">{BookName}</span>
        <img
          src={BookImage}
          alt=""
          className="h-[120px] w-auto absolute bottom-0 right-[16px]   "
        />
      </div>
    </div>
  );
};

export default CurrentlyReading;
