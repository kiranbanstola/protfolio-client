import { React, useState } from "react";
import facts from "./facts";
import { IconArrowsShuffle } from "@tabler/icons-react";

const RandomFacts = () => {
  const [fact, setFact] = useState(facts[0]);

  const handleNextFact = () => {
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    setFact(randomFact);
  };

  return (
    <span className="flex flex-col w-full gap-[8px] card-24 p-[24px]">
      <span className="flex justify-between items-center">
        <div className="flex flex-row gap-[8px]">
          <div className="heading-two text-neutral-900">{fact.id}</div>
          <div className="heading-two text-neutral-500">/ 10</div>
        </div>
        <span
          className="p-[8px] bg-brand-main text-neutral-0 border-[2px] rounded-full hover:cursor-pointer "
          onClick={handleNextFact}
        >
          <IconArrowsShuffle />
        </span>
      </span>
      <span className="body-one text-neutral-700">{fact.text}</span>
    </span>
  );
};

export default RandomFacts;
