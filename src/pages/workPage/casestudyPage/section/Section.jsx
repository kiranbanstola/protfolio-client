const Section = ({ heading }) => {
  return (
    <div className="justify-center flex flex-col  mx-auto gap-[16px]">
      <div className="flex caption-one font-spbold text-neutral-800">
        {heading}
      </div>
      <div className="flex flex-col max-w-[540px] p-[24px] card-24 gap-[8px]">
        <div className="flex body-one text-neutral-600">
          Because our Suggested Jobs page shows mixed job content based on
          search and application activity, a stray look into a dream job or a
          search for a friend could instantly dilute a user’s page with
          seemingly random results.
        </div>
      </div>
    </div>
  );
};

export default Section;
