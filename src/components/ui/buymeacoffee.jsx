import coffee from "../../assets/svg/buymeacoffee.svg";

const Buymeacoffee = ({ label }) => {
  return (
    <div className="flex text-center flex-col md:flex-row md:text-left justify-between items-center p-[12px] gap-[16px] card-16 rounded-full  ">
      <div className="flex flex-row gap-[8px]">
        <div className=" text-neutral-800 body-one ml-[16px]">{label}</div>
      </div>
      <a
        href="https://www.buymeacoffee.com/kiranbanstola"
        target="_blank"
        rel="noreferrer"
      >
        <div className="flex flex-row gap-[8px] px-[16px] py-[12px] border-[1px] bg-brand-main rounded-full">
          <img src={coffee} alt="Buy me a Coffee" />
          <div className=" text-neutral-0 cookiefont text-[20px]">
            Buy me a Coffee
          </div>
        </div>
      </a>
    </div>
  );
};

export default Buymeacoffee;
