const Chip = ({ chiplabel }) => {
  return (
    <span className="caption-regular whitespace-nowrap px-[8px] py-[4px] h-fit w-fit rounded-full bg-neutral-200 text-neutral-800 border-[1px] border-neutral-300">
      {chiplabel}
    </span>
  );
};

export default Chip;
