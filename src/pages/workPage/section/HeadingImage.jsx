const HeadingImage = ({ imgurl }) => {
  return (
    <img
      src={imgurl}
      alt="Heading Banner"
      className="max-w-[900px] aspect-[45/20] rounded-[24px] bg-background-default"
    />
  );
};

export default HeadingImage;
