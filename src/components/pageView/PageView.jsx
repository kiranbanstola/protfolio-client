import cn from "classnames";

const PageView = ({ className = "", children }) => {
  return (
    <section className={cn("max-w-[1160px] px-4 mt-64 mx-auto", className)}>
      {children}
    </section>
  );
};

export default PageView;
