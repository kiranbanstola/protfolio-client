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
        <span>
          <span className="heading-two text-brand-main">#{fact.id}</span>
          <span className="heading-two text-neutral-400"> /#10</span>
        </span>
        <span
          className="p-[8px] text-brand-main border-[2px] border-neutral-200 bg-neutral-50 rounded-full hover:cursor-pointer "
          onClick={handleNextFact}
        >
          <IconArrowsShuffle />
        </span>
      </span>
      <span className="body-one text-neutral-800">{fact.text}</span>
    </span>
  );
};

export default RandomFacts;
