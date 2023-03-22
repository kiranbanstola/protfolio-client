const TextAreaField = ({ inputName, header, placeHolder }) => {
  return (
    <div className="flex flex-col gap-[8px]">
      <label className="text-neutral-800 body-one font-bold">{header}</label>

      <textarea
        rows={4}
        name={inputName}
        placeholder={placeHolder}
        required
        className="
        resize-y row-3
         px-[16px] py-[14px] cursor-text text-neutral-800 body-one
        border-[1.75px] border-solid  border-neutral-400 rounded-[8px]
        placeholder:body-2-r placeholder-neutral-500 
        focus:outline-none focus:border-neutral-900 focus:ring-0 "
      />
    </div>
  );
};

export default TextAreaField;
