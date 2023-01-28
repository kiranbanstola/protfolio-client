import PageView from "../../components/pageView/PageView";

const Shop = () => {
  return (
    <PageView>
      <div className="text-left py-[64px]  ">
        <span className="text-brand-main label-1-low ">Shop.</span>
        <br />
        <span className="flex gap-[16px] display-2 text-neutral-800">
          Buy Resources Helpful for you
        </span>
        <div className=" text-center md:text-left  justify-start body-1-r text-neutral-600">
          Sharing and writing about my thoughts and tutorials on design,
          development, case studies, and personal life.
        </div>
      </div>
      <div className="grid grid-rows md:grid-cols-2 gap-[48px]"></div>
    </PageView>
  );
};

export default Shop;
