import { useEffect, useRef, useState } from "react";
import cn from "classnames";
import { Link, useLocation } from "react-router-dom";
import useWindowSize from "../../utils/useWindowSize";
import { IconBaselineDensityMedium } from "@tabler/icons-react";
import logo from "../../assets/logo.svg";
import NavDrawer from "../navDrawer/NavDrawer.jsx";
import headerData from "./headerData";

const Header = () => {
  const { pathname } = useLocation();
  const { width } = useWindowSize();
  const [isNavDrawerOpened, setIsNavDrawerOpened] = useState(false);

  const lastScrollPosition = useRef(0);
  const [isScrollingUp, setIsScrollingUp] = useState(true);
  useEffect(() => {
    const checkScroll = (ev) => {
      if (lastScrollPosition.current > window.scrollY) {
        setIsScrollingUp(true);
      } else {
        setIsScrollingUp(false);
      }
      lastScrollPosition.current = window.scrollY;
    };
    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  if (width < 786) {
    return (
      <>
        <nav className="flex  mt-[24px] mx-[16px] justify-between fixed top-0 left-0 right-0 z-50">
          <div className="header-bg-square">
            <Link to="/">
              <img src={logo} alt="logo" className="w-[40px]  aspect-auto" />
            </Link>
          </div>
          <div className="header-bg-square">
            <IconBaselineDensityMedium
              size={24}
              className="cursor-pointer"
              onClick={() => setIsNavDrawerOpened((state) => !state)}
            />
          </div>
        </nav>

        <NavDrawer
          pathname={pathname}
          isOpened={isNavDrawerOpened}
          toggleDrawer={() => setIsNavDrawerOpened((state) => !state)}
        />
      </>
    );
  }

  return (
    <nav
      className={`max-w-[960px]  mt-[32px] mx-auto justify-center z-50 fixed top-0 left-0 right-0  ${
        isScrollingUp ? "translate-y-0" : "-translate-y-[200%]"
      } transition-transform duration-[180ms] ease-in-out delay-[120ms] `}
    >
      <div className="flex mx-[16px] justify-between">
        <div className="header-bg-square">
          <Link to="/">
            <img src={logo} alt="logo" className="w-[40px]  aspect-auto" />
          </Link>
        </div>

        <div className="header-bg">
          {headerData.map((header) => (
            <Link
              key={header.id}
              to={header.link}
              className={cn("hover:text-neutral-900 ", {
                "header-active ": header.link === pathname,
                "header-inactive": header.link !== pathname,
              })}
            >
              {header.title}
            </Link>
          ))}
        </div>
        {/* <div className="header-bg-square">
          <IconBaselineDensityMedium
            size={24}
            className="cursor-pointer"
            onClick={() => setIsNavDrawerOpened((state) => !state)}
          />
        </div> */}
      </div>
    </nav>
  );
};

export default Header;
