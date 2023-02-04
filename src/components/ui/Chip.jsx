const Chip = ({ chiplabel }) => {
  return (
    <span className="caption-two whitespace-nowrap px-[8px] py-[4px] h-fit w-fit rounded-full bg-neutral-50 text-neutral-800 border-[1px] border-neutral-200">
      {chiplabel}
    </span>
  );
};

export default Chip;
