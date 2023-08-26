const InputFieldv2 = ({ inputName, header, type, placeHolder }) => {
  return (
    <div className="flex flex-col w-full ">
      <input
        type={type}
        name={inputName}
        placeholder={placeHolder}
        className="
        flex-1
        items-center  py-[4px] cursor-text text-neutral-800 body-one 
        border-b-[1.75px] border-solid  border-neutral-400 
        placeholder:body-one placeholder-neutral-500 
        focus:outline-none focus:border-neutral-900 focus:ring-0
        disabled:bg-neutral-300 disabled:text-neutral-500 disabled:border-neutral-200 disabled:cursor-not-allowed"
        required
      />
    </div>
  );
};

export default InputFieldv2;
