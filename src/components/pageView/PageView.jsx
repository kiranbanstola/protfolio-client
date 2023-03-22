import cn from "classnames";

const PageView = ({ className = "", children }) => {
  return (
    <div className={cn("max-w-[900px] px-[8px] mx-auto", className)}>
      {children}
    </div>
  );
};

export default PageView;
