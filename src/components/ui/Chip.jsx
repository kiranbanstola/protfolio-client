const Chip = ({ chipText }) => {
  return (
    <span className="body-3 px-[16px] py-[8px] rounded-[8px] justify-center text-center  bg-brand-light text-brand-primary">
      {chipText}
    </span>
  );
};

export default Chip;
