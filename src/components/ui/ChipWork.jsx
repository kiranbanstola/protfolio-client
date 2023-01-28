const Chip = ({ chiplabel }) => {
  return (
    <span className="caption-regular whitespace-nowrap px-[8px] py-[4px] h-fit w-fit rounded-full  text-neutral-800 border-[1px] border-neutral-200">
      {chiplabel}
    </span>
  );
};

export default Chip;
