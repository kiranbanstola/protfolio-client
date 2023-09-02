import { useEffect, useRef, useState } from "react";
import cn from "classnames";
import { Link, useLocation } from "react-router-dom";
import useWindowSize from "../../utils/useWindowSize";
import logo from "../../assets/logo.svg";
import NavDrawer from "../navDrawer/NavDrawer";
import headerData from "./headerData";
import { List } from "@phosphor-icons/react";

const Header = () => {
  const { pathname } = useLocation();
  const { width } = useWindowSize();
  const [isNavDrawerOpened, setIsNavDrawerOpened] = useState(false);
  const [isFocused, setIsFocused] = useState(true);
  const navRef = useRef();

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
  useEffect(() => {
    const handleFocus = () => {
      setIsFocused(true);
    };
    const handleBlur = () => {
      setIsFocused(false);
    };

    const navElement = navRef.current;
    if (navElement) {
      navElement.addEventListener("mouseenter", handleFocus);
      navElement.addEventListener("mouseleave", handleBlur);

      return () => {
        navElement.removeEventListener("mouseenter", handleFocus);
        navElement.removeEventListener("mouseleave", handleBlur);
      };
    }
  }, []);

  if (width < 786) {
    return (
      <>
        <nav className="flex  mt-[24px] mx-[16px] justify-between fixed top-0 left-0 right-0 z-50">
          <Link to="/">
            <div className="header-bg-square z-[999]">
              <img src={logo} alt="logo" className="w-[40px] aspect-auto" />
            </div>
          </Link>
          <div
            className="header-bg-square"
            onClick={() => setIsNavDrawerOpened((state) => !state)}
          >
            <List size={24} />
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
      className={`max-w-[960px]  mt-[32px] mx-auto justify-center z-50 fixed top-0 left-0 right-0 ${
        isFocused && !isScrollingUp ? "translate-y-0" : ""
      } ${
        isScrollingUp ? "translate-y-0" : "-translate-y-[200%]"
      }  transition-transform duration-[180ms] ease-in-out delay-[120ms] `}
      ref={navRef}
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
              className={cn(" ", {
                "header-active ":
                  header.link === "/"
                    ? pathname === header.link
                    : pathname.includes(header.link),
                "header-inactive": header.link !== pathname,
              })}
            >
              {header.title}
            </Link>
          ))}
        </div>
        {/* <div
          className="header-bg-square"
          onClick={() => setIsNavDrawerOpened((state) => !state)}
        >
          <List size={24} />
        </div> */}
      </div>
    </nav>
  );
};

export default Header;
