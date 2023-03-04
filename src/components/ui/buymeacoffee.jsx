import React from "react";
import coffee from "../../assets/svg/buymeacoffee.svg";

const Buymeacoffee = () => {
  return (
    <a
      href="https://www.buymeacoffee.com/kiranbanstola"
      target="_blank"
      rel="noreferrer"
    >
      <div className="flex flex-row gap-[8px] px-[24px] py-[16px] bg-brand-main text-neutral-0 rounded-[12px] button-text ">
        <img src={coffee} alt="Buy me a Coffee" />
        Buy me a Coffee
      </div>
    </a>
  );
};

export default Buymeacoffee;
