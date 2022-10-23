const Textarea = ({ header, placeHolder }) => {
  return (
    <div className="flex flex-col gap-[8px]">
      <label className="text-neutral-700 text-[14px]">{header}</label>
      <textarea
        placeholder={placeHolder}
        className="
          
          items-center px-[16px] py-[14px] cursor-text text-neutral-700 text-[14px]
          border-[1.25px] border-solid  border-neutral-400 rounded-[6px]
          placeholder:text-[14px] placeholder-neutral-500 
          hover:border-solid hover:border-brand-dark hover:ring-0
          focus:outline-none focus:border-brand-primary focus:ring-0
          disabled:bg-neutral-300 disabled:text-neutral-500 disabled:border-neutral-200 "
      />
    </div>
  );
};

export default Textarea;
