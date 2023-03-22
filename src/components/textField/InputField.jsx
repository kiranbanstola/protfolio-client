const InputField = ({ inputName, header, type, placeHolder }) => {
  return (
    <div className="flex flex-col gap-[8px]">
      <label className="text-neutral-800 body-one font-bold">{header}</label>
      <input
        type={type}
        name={inputName}
        placeholder={placeHolder}
        className="
        flex-1
        items-center px-[16px] py-[14px] cursor-text text-neutral-800 body-one 
        border-[1.75px] border-solid  border-neutral-400 rounded-[8px]
        placeholder:body-one placeholder-neutral-500 
        focus:outline-none focus:border-neutral-900 focus:ring-0
        disabled:bg-neutral-300 disabled:text-neutral-500 disabled:border-neutral-200"
        required
      />
    </div>
  );
};

export default InputField;
