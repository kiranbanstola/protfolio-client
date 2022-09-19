import { IconCopyright } from "@tabler/icons";

const Footer = () => {
  return (
    <div
      className=" flex my-6 max-w-[1040px] mx-auto max-h-[calc(100vh-62px)]"
      style={{ backgroundColor: "red" }}
    >
      {/* For Copyright */}
      <div className="nav-Font flex items-center space-x-1 ">
        <div>
          <IconCopyright
            size={18} // set custom `width` and `height`
            color="grey" // set `stroke` color
            stroke={2} // set `stroke-width`
            strokeLinejoin="round"
          />{" "}
        </div>
        <div> 2022 Kiran Banstola.</div>
      </div>
      {/* For Pages */}
    </div>
  );
};

export default Footer;
