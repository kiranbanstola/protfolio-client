const ProjectSummary = ({ Success, WhatLearn }) => {
  return (
    <div className="justify-center mx-auto">
      <div className="flex flex-col max-w-[540px] p-[24px] card-24 gap-[8px]">
        <div className="flex caption-one font-spbold text-neutral-800">
          Project Summary
        </div>
        <div className="flex body-one text-neutral-600">
          Because our Suggested Jobs page shows mixed job content based on
          search and application activity, a stray look into a dream job or a
          search for a friend could instantly dilute a user’s page with
          seemingly random results.
          {Success}
          {WhatLearn}
        </div>
      </div>
    </div>
  );
};

export default ProjectSummary;
