const InputField = ({
  inputName,
  header,
  type,
  placeHolder,
  value,
  onChange,
}) => {
  return (
    <div className="flex flex-col w-full ">
      <label className="text-content-primary heading-four">{header}</label>

      <input
        type={type}
        name={inputName}
        value={value}
        onChange={onChange}
        placeholder={placeHolder}
        className=" customtextfield"
        required
      />
    </div>
  );
};

export default InputField;
