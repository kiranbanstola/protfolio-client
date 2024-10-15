import React, { useEffect, useRef, useState } from "react";
import cn from "classnames";
import { Link, useLocation } from "react-router-dom";
import useWindowSize from "../../utils/useWindowSize";
import logo from "../../assets/logo.svg";
import NavDrawer from "../navDrawer/NavDrawer";
import headerData from "./headerData";
import { CaretDown, CaretUp, List } from "@phosphor-icons/react";
import DropdownMenu from "../ui/dropdownMenu/DropdownMenu";

const Header = () => {
  const { pathname } = useLocation(); // Get the current route path
  const { width } = useWindowSize();
  const [isNavDrawerOpened, setIsNavDrawerOpened] = useState(false);
  const [isDropdownMenuOpen, setDropdownMenuOpen] = useState(false);

  const dropdownMenuRef = useRef();

  // Close the dropdown when the document is clicked or scrolled, but not when route changes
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

  // Toggle dropdown menu state, preserving it on route changes
  const handleDropdownToggle = () => {
    setDropdownMenuOpen((prev) => !prev); // Toggle the dropdown state
  };

  if (width < 786) {
    return (
      <>
        <nav className="flex mt-6 mx-4 justify-between fixed top-0 left-0 right-0 z-[100]">
          <div className="header-bg-square">
            <Link to="/">
              <img src={logo} alt="logo" className="w-10 aspect-auto" />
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
    <nav className="max-w-[1160px] mt-8 flex mx-auto justify-center items-center z-[100] fixed top-0 left-0 right-0">
      <div className="flex mx-4 gap-2 relative w-fit justify-center">
        <div className="header-bg-square z-10">
          <Link to="/">
            <img src={logo} alt="logo" className="w-10 aspect-auto" />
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
            >
              {header.title}
            </Link>
          ))}
        </div>

        {/* Contact section with dropdown */}
        <div
          className="header-bg z-10 cursor-pointer"
          onMouseEnter={() => setDropdownMenuOpen(true)} // Open dropdown on hover
          onMouseLeave={() => setDropdownMenuOpen(false)} // Close dropdown when mouse leaves
          onClick={handleDropdownToggle} // Toggle dropdown on click
        >
          <div className="header-inactive flex gap-4">
            Contact
            {isDropdownMenuOpen ? (
              <CaretUp size={24} weight="bold" />
            ) : (
              <CaretDown size={24} weight="bold" />
            )}
          </div>

          {/* Dropdown menu appears when open */}
          {isDropdownMenuOpen && (
            <div ref={dropdownMenuRef} className="absolute top-12 right-0 z-50">
              <DropdownMenu />
            </div>
          )}
        </div>

        <div className="header-bg left-4 right-4 z-0 top-1/4 h-8 absolute"></div>
      </div>
    </nav>
  );
};

export default Header;
