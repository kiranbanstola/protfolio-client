const TextAreaField = ({ inputName, header, placeHolder }) => {
  return (
    <div className="flex flex-col gap-[8px]">
      <label className="text-neutral-700 heading-four">{header}</label>

      <textarea
        rows={4}
        name={inputName}
        placeholder={placeHolder}
        required
        className="
        resize-y row-5 customtextfield"
      />
    </div>
  );
};

export default TextAreaField;
