import React from "react";

const GoalProblem = ({ problem, goal }) => {
  return (
    <section
      className="flex flex-col gap-[24px] 
    "
    >
      {/* Goal Section */}
      {goal && (
        <div className="flex flex-col card-24 p-[32px] gap-[8px]">
          <div className="heading-two text-neutral-800">Goal</div>
          <div className="body-one text-neutral-700">
            {goal.map((study, index) => (
              <div key={index}>{study.finding}</div>
            ))}
          </div>
        </div>
      )}

      {/* Problem Section */}
      {problem && (
        <div className="flex flex-col card-24 p-[32px] gap-[8px]">
          <div className="heading-two text-neutral-800">Problem</div>
          <div className="body-one text-neutral-700">
            {problem.map((study, index) => (
              <div key={index}>{study.finding}</div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default GoalProblem;
