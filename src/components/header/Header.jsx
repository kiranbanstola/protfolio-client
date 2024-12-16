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
  const [animationTriggered, setAnimationTriggered] = useState(false);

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

    // Trigger the animation on mount
    setAnimationTriggered(true); // Immediately trigger animation

    return () => {
      document.removeEventListener("mousedown", handleDocumentClick);
      document.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Toggle dropdown menu state, preserving it on route changes
  const handleDropdownToggle = () => {
    setDropdownMenuOpen((prev) => !prev); // Toggle the dropdown state
  };

  const calculateDelay = (baseDelay, index, interval = 0.15) =>
    `${baseDelay + index * interval}s`;

  if (width < 786) {
    return (
      <>
        <nav className="flex mb-6 mx-4 justify-between fixed bottom-0 left-0 right-0 z-[100]">
          <div className="header-bg-square">
            <Link to="/">
              <img src={logo} alt="logo" className="w-10 aspect-auto" />
            </Link>
          </div>
          <div className="flex gap-4">
            <div
              className="header-bg-square"
              onClick={() => setIsNavDrawerOpened((state) => !state)}
            >
              <List size={24} />
            </div>
            <div
              className="header-bg z-10 cursor-pointer"
              onClick={handleDropdownToggle} // Open/close dropdown on click
            >
              <div className="header-inactive flex gap-4">Contact</div>

              {/* Dropdown menu appears when open */}
              {isDropdownMenuOpen && (
                <div
                  ref={dropdownMenuRef}
                  className="absolute bottom-12 right-0 z-50"
                >
                  <DropdownMenu />
                </div>
              )}
            </div>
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
    <nav className="max-w-[1160px] mb-8 flex mx-auto justify-center items-center z-[100] fixed bottom-0 left-0 right-0">
      <div className="flex mx-4 gap-2 relative w-fit justify-center">
        <div className="header-bg z-10">
          {headerData.map((header, idx) => (
            <Link
              key={header.id}
              to={header.link}
              className={cn("block", {
                "header-active":
                  header.link === "/"
                    ? pathname === header.link
                    : pathname.includes(header.link),
                "header-inactive": header.link !== pathname,
              })}
              style={{
                animation: animationTriggered
                  ? "revealBottom 0.9s ease-out forwards"
                  : "", // Apply animation immediately
                animationDelay: calculateDelay(0, idx),
              }}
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
          <div
            className="header-inactive flex gap-4"
            style={{
              animation: animationTriggered
                ? "revealBottom 0.9s ease-out forwards"
                : "", // Apply animation immediately
              animationDelay: calculateDelay(headerData.length * 0.5, 0),
            }}
          >
            Contact
            {isDropdownMenuOpen ? (
              <CaretDown size={24} weight="bold" />
            ) : (
              <CaretUp size={24} weight="bold" />
            )}
          </div>

          {/* Dropdown menu appears when open */}
          {isDropdownMenuOpen && (
            <div
              ref={dropdownMenuRef}
              className="absolute bottom-12 right-0 z-50"
            >
              <DropdownMenu />
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;
