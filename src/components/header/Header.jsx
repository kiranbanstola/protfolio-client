import React, { useEffect, useRef, useState } from "react";
import cn from "classnames";
import { Link, useLocation } from "react-router-dom";
import useWindowSize from "../../utils/useWindowSize";
import { Drawer } from "vaul"; // Import Vaul Drawer
import headerData from "./headerData";
import { CaretDown, CaretUp, List } from "@phosphor-icons/react";
import DropdownMenu from "../ui/dropdownMenu/DropdownMenu";

const Header = () => {
  const { pathname } = useLocation(); // Get the current route path
  const { width } = useWindowSize();
  const [isDropdownMenuOpen, setDropdownMenuOpen] = useState(false);
  const [animationTriggered, setAnimationTriggered] = useState(false);
  const [isDrawerOpen, setDrawerOpen] = useState(false); // Manage drawer state

  const dropdownMenuRef = useRef();

  // Close the dropdown when the document is clicked or scrolled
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
    setAnimationTriggered(true);

    return () => {
      document.removeEventListener("mousedown", handleDocumentClick);
      document.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Toggle dropdown menu state
  const handleDropdownToggle = () => {
    setDropdownMenuOpen((prev) => !prev);
  };

  const calculateDelay = (baseDelay, index, interval = 0.15) =>
    `${baseDelay + index * interval}s`;

  // Close the drawer and navigate to the link
  const handleLinkClick = () => {
    setDrawerOpen(false); // Close the drawer
  };

  // For smaller screens, use Vaul Drawer
  if (width < 786) {
    return (
      <section className="fixed bottom-0 left-0 right-0 z-[100]">
        <div className="absolute flex bottom-4 justify-center w-full">
          <Drawer.Root
            open={isDrawerOpen} // Control the drawer state
            onOpenChange={(isOpen) => setDrawerOpen(isOpen)} // Update state when drawer opens/closes
          >
            <Drawer.Trigger asChild>
              <div className="relative header-bg-square cursor-pointer">
                <List size={24} />
              </div>
            </Drawer.Trigger>

            <Drawer.Portal>
              <Drawer.Overlay className="fixed inset-0 bg-black/40" />
              <Drawer.Content className="bg-gray-100 h-fit fixed z-[200] bottom-0 left-0 right-0 outline-none">
                <div className="p-4 bg-white">
                  <div
                    aria-hidden
                    className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-gray-300 mb-8"
                  />
                  {/* Drawer Content */}
                  <div className="flex flex-col gap-6 px-8 overflow-y-auto">
                    {headerData.map((item) => (
                      <Link
                        key={item.id}
                        to={item.link}
                        onClick={handleLinkClick} // Close the drawer when the link is clicked
                        className={cn("display-one text-left", {
                          "text-neutral-900 underline ": item.link === pathname,
                          "text-neutral-400 ": item.link !== pathname,
                        })}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </Drawer.Content>
            </Drawer.Portal>
          </Drawer.Root>
        </div>
      </section>
    );
  }

  // For larger screens, use standard header with dropdown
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
                  : "",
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
                : "",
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
