const Pills = ({ bgColor, textColor, Text }) => {
  return (
    <div
      className="p-4 rounded-xl shadow "
      style={{ backgroundColor: "bgColor" }}
    >
      {Text}
    </div>
  );
};

export default Pills;
