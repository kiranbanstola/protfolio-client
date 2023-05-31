import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import cn from "classnames";
import useWindowSize from "../../utils/useWindowSize";
import PageView from "../pageView/PageView";
import { IconBaselineDensityMedium } from "@tabler/icons-react";
import logo from "../../assets/image/logo.png";
import headerData from "./headerData";
import NavDrawer from "../navDrawer/NavDrawer.jsx";

const Header = () => {
  const { pathname } = useLocation();
  const { width } = useWindowSize();
  const [isNavDrawerOpened, setIsNavDrawerOpened] = useState(false);

  if (width < 786) {
    return (
      <>
        <PageView className="py-2">
          <div className="flex items-center justify-between">
            <Link to="/">
              <img src={logo} alt="logo" className="h-16" />
            </Link>
            <IconBaselineDensityMedium
              size={25}
              className="cursor-pointer"
              onClick={() => setIsNavDrawerOpened((state) => !state)}
            />
          </div>
        </PageView>

        <NavDrawer
          pathname={pathname}
          isOpened={isNavDrawerOpened}
          toggleDrawer={() => setIsNavDrawerOpened((state) => !state)}
        />
      </>
    );
  }

  return (
    <div className="py-[32px]">
      <PageView>
        <div className="flex items-center justify-between  ">
          <Link to="/">
            <img src={logo} alt="logo" className="h-[48px] aspect-auto" />
          </Link>
          <div className="flex items-center space-x-[32px]">
            <div className="flex items-center space-x-10">
              {headerData.map((header) => (
                <Link
                  key={header.id}
                  to={header.link}
                  className={cn("hover:text-neutral-900 caption-two", {
                    "text-neutral-900 border-b-[2px] border-neutral-900 ":
                      header.link === pathname,
                    "text-neutral-500": header.link !== pathname,
                  })}
                >
                  {header.title}
                </Link>
              ))}
            </div>
            <div className="flex items-center space-x-5">
              <Link
                to="/contact"
                className="caption-two text-brand-main font-spmedium hover:texthover

              "
              >
                Let's Talk
              </Link>
            </div>
          </div>
        </div>
      </PageView>
    </div>
  );
};

export default Header;
