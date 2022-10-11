const Chip = ({ bgColor, txtColor, platform }) => {
  return (
    <div
      className="  p-[10px] rounded-full justify-center text-center flex-none max-w-auto "
      style={{ backgroundColor: bgColor }}
    >
      <p3-body style={{ color: txtColor }}>{platform}</p3-body>
    </div>
  );
};

export default Chip;
