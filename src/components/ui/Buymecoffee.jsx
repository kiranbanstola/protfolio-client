import coffee from "../../assets/svg/buymeacoffee.svg";

const Buymecoffee = ({ label }) => {
  return (
    <section className="flex flex-col md:flex-row text-center md:text-left justify-between items-center p-[12px] gap-[16px] border-[2px] border-charcoal_grey-300 rounded-[24px] md:rounded-full">
      <div className="flex flex-row gap-[8px]  text-charcoal_grey-900 heading-four ml-[16px]">
        {label}
      </div>
      <a
        href="https://www.buymeacoffee.com/kiranbanstola"
        target="_blank"
        rel="noreferrer"
      >
        <div className="flex flex-row gap-[8px] px-[16px] py-[12px] border-[1px] bg-charcoal_grey-900 rounded-full">
          <img src={coffee} alt="Buy me a Coffee" />
          <span className=" text-base-white cookiefont text-[20px]">
            Buy me a Coffee
          </span>
        </div>
      </a>
    </section>
  );
};

export default Buymecoffee;
