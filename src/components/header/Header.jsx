import React, { useEffect, useRef, useState } from "react";
import cn from "classnames";
import { Link, useLocation } from "react-router-dom";
import useWindowSize from "../../utils/useWindowSize";
import logo from "../../assets/logo.svg";
import NavDrawer from "../navDrawer/NavDrawer";
import headerData from "./headerData";
import { DotsThreeCircleVertical, List } from "@phosphor-icons/react";
import DropdownMenu from "../ui/dropdownMenu/DropdownMenu";

const Header = () => {
  const { pathname } = useLocation();
  const { width } = useWindowSize();
  const [isNavDrawerOpened, setIsNavDrawerOpened] = useState(false);
  // const [isFocused, setIsFocused] = useState(true);
  // const navRef = useRef();

  // const lastScrollPosition = useRef(0);
  // const [isScrollingUp, setIsScrollingUp] = useState(true);
  const [isDropdownMenuOpen, setDropdownMenuOpen] = useState(false);

  const dropdownMenuRef = useRef();

  // useEffect(() => {
  //   const checkScroll = (ev) => {
  //     if (lastScrollPosition.current > window.scrollY) {
  //       setIsScrollingUp(true);
  //     } else {
  //       setIsScrollingUp(false);
  //     }
  //     lastScrollPosition.current = window.scrollY;
  //   };

  //   window.addEventListener("scroll", checkScroll);
  //   return () => window.removeEventListener("scroll", checkScroll);
  // }, []);

  // useEffect(() => {
  //   const handleFocus = () => {
  //     setIsFocused(true);
  //   };
  //   const handleBlur = () => {
  //     setIsFocused(false);
  //   };

  //   const navElement = navRef.current;
  //   if (navElement) {
  //     navElement.addEventListener("mouseenter", handleFocus);
  //     navElement.addEventListener("mouseleave", handleBlur);

  //     return () => {
  //       navElement.removeEventListener("mouseenter", handleFocus);
  //       navElement.removeEventListener("mouseleave", handleBlur);
  //     };
  //   }
  // }, []);

  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (
        dropdownMenuRef.current &&
        !dropdownMenuRef.current.contains(event.target)
      ) {
        setDropdownMenuOpen(false);
      }
    };

    const handleScroll = () => {
      setDropdownMenuOpen(false);
    };

    document.addEventListener("mousedown", handleDocumentClick);
    document.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("mousedown", handleDocumentClick);
      document.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleDropdownItemClick = () => {
    setDropdownMenuOpen(false);
  };

  if (width < 786) {
    return (
      <>
        <nav className="flex  mt-6 mx-4 justify-between fixed top-0 left-0 right-0 z-[100]">
          <div className="header-bg-square">
            <Link to="/">
              <img src={logo} alt="logo" className="w-10  aspect-auto" />
            </Link>
          </div>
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
    // <nav
    //   className={`max-w-[1160px]  mt-8 flex mx-auto justify-center items-center z-[100] fixed top-0 left-0 right-0 ${
    //     isFocused && !isScrollingUp ? "translate-y-0" : ""
    //   } ${
    //     isScrollingUp ? "translate-y-0" : "-translate-y-[200%]"
    //   }  transition-transform duration-[180ms] ease-in-out delay-[120ms] `}
    //   ref={navRef}
    // >
    <nav className="max-w-[1160px]  mt-8 flex mx-auto justify-center items-center z-[100] fixed top-0 left-0 right-0">
      <div className="flex mx-4 gap-2 relative w-fit  justify-center  ">
        <div className="header-bg-square z-10">
          <Link to="/">
            <img src={logo} alt="logo" className="w-10  aspect-auto" />
          </Link>
        </div>

        <div className="header-bg z-10">
          {headerData.map((header) => (
            <Link
              key={header.id}
              to={header.link}
              className={cn(" ", {
                "header-active":
                  header.link === "/"
                    ? pathname === header.link
                    : pathname.includes(header.link),
                "header-inactive": header.link !== pathname,
              })}
              onClick={handleDropdownItemClick} // Close the dropdown on list item click
            >
              {header.title}
            </Link>
          ))}
        </div>

        <div
          className="header-bg-square z-10"
          onClick={() => setDropdownMenuOpen((state) => !state)}
        >
          <DotsThreeCircleVertical size={32} weight="bold" />
        </div>
        {isDropdownMenuOpen && (
          <div ref={dropdownMenuRef} className="absolute top-12 right-0 z-50">
            <DropdownMenu />
          </div>
        )}

        <div className=" header-bg left-4 right-4 z-0 top-1/4  h-8 absolute "></div>
      </div>
    </nav>
  );
};

export default Header;
