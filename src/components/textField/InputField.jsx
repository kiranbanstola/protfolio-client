const InputField = ({ inputName, header, type, placeHolder }) => {
  return (
    <div className="flex flex-col w-full ">
      <label className="text-neutral-700 heading-four">{header}</label>

      <input
        type={type}
        name={inputName}
        placeholder={placeHolder}
        className=" customtextfield"
        required
      />
    </div>
  );
};

export default InputField;
