import cn from "classnames";

const PageView = ({ className = "", children }) => {
  return (
    <div
      className={cn("max-w-[960px] px-[16px] mt-[240px] mx-auto", className)}
    >
      {children}
    </div>
  );
};

export default PageView;
