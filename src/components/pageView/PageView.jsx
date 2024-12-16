import cn from "classnames";

const PageView = ({ className = "", children }) => {
  return (
    <section className={cn("max-w-[1160px] px-4  mx-auto", className)}>
      {children}
    </section>
  );
};

export default PageView;
