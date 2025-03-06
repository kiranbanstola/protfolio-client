import React, { useEffect, useState } from "react";
import cn from "classnames";
import { Link, useLocation } from "react-router-dom";
import useWindowSize from "../../utils/useWindowSize";
import { Drawer } from "vaul";
import headerData from "./headerData";
import { List } from "@phosphor-icons/react";
import GradBlur from "./GradBlur";
import dropdownItems from "./dropdownItems"; // Import the social icons data
import ContactSection from "../../pages/contactPage/ContactSection";

// Simple tooltip component
const Tooltip = ({ children, text }) => {
  return (
    <div className="relative group">
      {children}
      <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 invisible group-hover:visible transition-opacity duration-200 opacity-0 group-hover:opacity-100">
        <div className="bg-neutral-800 text-white text-body-one rounded-full px-4 py-2 whitespace-nowrap">
          {text}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-neutral-800"></div>
        </div>
      </div>
    </div>
  );
};

const Header = () => {
  const { pathname } = useLocation();
  const { width } = useWindowSize();
  const [animationTriggered, setAnimationTriggered] = useState(false);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [open, setOpen] = useState(false);

  // Trigger the animation on mount
  useEffect(() => {
    setAnimationTriggered(true);
  }, []);

  const calculateDelay = (baseDelay, index, interval = 0.15) =>
    `${baseDelay + index * interval}s`;

  // Close the drawer and navigate to the link
  const handleLinkClick = () => {
    setDrawerOpen(false);
  };

  // For smaller screens, use Vaul Drawer
  if (width < 786) {
    return (
      <section className="fixed bottom-0 left-0 right-0 z-[100]">
        <div className="absolute flex bottom-4 justify-center w-full">
          <Drawer.Root
            open={isDrawerOpen}
            onOpenChange={(isOpen) => setDrawerOpen(isOpen)}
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
                        onClick={handleLinkClick}
                        className={cn("display-one text-left", {
                          "text-neutral-900 underline": item.link === pathname,
                          "text-neutral-400": item.link !== pathname,
                        })}
                      >
                        {item.title}
                      </Link>
                    ))}
                    {/* Add social icons to drawer as well */}
                    <div className="flex gap-4 pt-4 justify-start">
                      {dropdownItems.map((item, idx) => (
                        <a
                          key={idx}
                          href={item.link}
                          target={item.openInNewTab ? "_blank" : "_self"}
                          rel={item.openInNewTab ? "noopener noreferrer" : ""}
                          className="text-neutral-600 hover:text-neutral-900 transition-colors"
                        >
                          {item.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </Drawer.Content>
            </Drawer.Portal>
          </Drawer.Root>
        </div>
      </section>
    );
  }

  // For larger screens, use standard header with direct social icons
  return (
    <nav className="w-screen pb-4 pt-20 flex mx-auto justify-center items-center z-[70] fixed bottom-0 left-0 right-0">
      <GradBlur />
      <div className="relative flex mx-4 gap-4 w-fit justify-center items-center">
        {/* Main navigation links */}
        <div className="flex p-2 text-neutral z-10">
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
        {/* Divider */}
        <div
          className="h-6 w-px bg-neutral-300 z-10"
          style={{
            animation: animationTriggered
              ? "revealBottom 0.9s ease-out forwards"
              : "",
            animationDelay: calculateDelay(headerData.length * 0.5, 0),
          }}
        />
        {/* Social media icons with tooltips */}
        <div className="flex">
          {dropdownItems.map((item, idx) => (
            <div
              key={idx}
              style={{
                animation: animationTriggered
                  ? "revealBottom 0.9s ease-out forwards"
                  : "",
                animationDelay: calculateDelay(
                  headerData.length * 0.5,
                  idx + 1
                ),
              }}
            >
              <Tooltip text={item.name}>
                {item.openInNewTab ? (
                  <span className="flex w-fit">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full text-neutral-600 hover:hover-property hover:text-neutral-90 "
                    >
                      {item.icon}
                    </a>
                  </span>
                ) : (
                  <Drawer.Root
                    open={open}
                    onOpenChange={setOpen}
                    repositionInputs={false}
                  >
                    <span className="flex w-fit">
                      <Drawer.Trigger asChild className="hover:cursor-pointer ">
                        <Link
                          to={item.link}
                          // onClick={handleContactClick}
                          className={cn(
                            "p-3 rounded-full text-neutral-600 hover:hover-property hover:text-neutral-90",
                            {
                              " p-3 rounded-full bg-neutral-200 text-neutral-800 ":
                                pathname === item.link,
                            }
                          )}
                        >
                          {item.icon}
                        </Link>
                      </Drawer.Trigger>
                    </span>
                    <Drawer.Portal>
                      <Drawer.Overlay className="fixed inset-0 bg-black/40 z-[80]" />
                      <Drawer.Content className="fixed inset-x-4 bottom-4 mx-auto  h-fit z-[100]  ">
                        <ContactSection />
                      </Drawer.Content>
                    </Drawer.Portal>
                  </Drawer.Root>
                )}
              </Tooltip>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Header;
