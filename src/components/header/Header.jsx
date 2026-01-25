import React, { useEffect, useState } from "react";
import cn from "classnames";
import { Link, useLocation } from "react-router-dom";
import useWindowSize from "../../utils/useWindowSize";
import { Drawer } from "vaul";
import headerData from "./headerData";
import { ChatsCircle, List, X } from "@phosphor-icons/react";
import GradBlur from "./GradBlur";
import dropdownItems from "./dropdownItems";
import ContactSection from "../../components/contact/ContactSection";
import ToolTip from "../../components/ToolTip";
import MyButton from "../ui/MyButton";

const Header = () => {
  const { pathname } = useLocation();
  const { width } = useWindowSize();
  const [animationTriggered, setAnimationTriggered] = useState(false);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [nestedOpen, setNestedOpen] = useState(false);
  // const [open, setOpen] = useState(false);

  useEffect(() => {
    setAnimationTriggered(true);
  }, []);

  const calculateDelay = (baseDelay, index, interval = 0.15) =>
    `${baseDelay + index * interval}s`;

  const handleLinkClick = () => {
    setDrawerOpen(false);
  };

  const isContactItem = (item) => item.name.toLowerCase() === "contact";

  if (width < 786) {
    return (
      <section className="fixed bottom-8  right-16 z-[100]">
        <div className="absolute flex bottom-4 justify-center w-full">
          <Drawer.Root
            open={isDrawerOpen}
            onOpenChange={(isOpen) => setDrawerOpen(isOpen)}
          >
            <Drawer.Trigger asChild>
              <MyButton
                type="secondarybutton"
                icon={<List size={24} weight="bold" />}
                className="relative "
              />
            </Drawer.Trigger>

            <Drawer.Portal>
              <Drawer.Overlay className="fixed inset-0 bg-black/40 z-[100]" />
              <Drawer.Content className="bg-gray-100 fixed bottom-0 left-0 right-0 z-[110] rounded-t-3xl">
                <div className="p-4 bg-white">
                  <div
                    aria-hidden
                    className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-gray-300 mb-8"
                  />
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
                    <div className="flex gap-4 pt-4 justify-start">
                      {dropdownItems.map((item, idx) =>
                        isContactItem(item) ? (
                          <Drawer.NestedRoot
                            dismissible={false}
                            key={idx}
                            open={nestedOpen}
                            onOpenChange={setNestedOpen}
                          >
                            <Drawer.Trigger asChild>
                              <span className="text-neutral-600 hover:text-neutral-900 cursor-pointer transition-colors">
                                {item.icon}
                              </span>
                            </Drawer.Trigger>
                            <Drawer.Portal>
                              <Drawer.Overlay className="fixed inset-0 bg-white/[0.08] z-[120] backdrop-blur-3xl" />
                              <Drawer.Content className="fixed rounded-[32px]  bottom-8 mx-auto h-fit z-[130] w-full bg-white/90  p-8 ">
                                <span className="absolute -top-16  flex w-screen items-center justify-center z-[100]">
                                  <MyButton
                                    icon={<X size={24} weight="bold" />}
                                    type="secondarybutton"
                                    onClick={() => setNestedOpen(false)}
                                  />
                                </span>
                                <ContactSection />
                              </Drawer.Content>
                            </Drawer.Portal>
                          </Drawer.NestedRoot>
                        ) : (
                          <a
                            key={idx}
                            href={item.link}
                            target={item.openInNewTab ? "_blank" : "_self"}
                            rel={item.openInNewTab ? "noopener noreferrer" : ""}
                            className="text-neutral-600 hover:text-neutral-900 transition-colors"
                          >
                            {item.icon}
                          </a>
                        ),
                      )}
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

      <div
        className="relative flex mx-4 gap-4 w-fit justify-center items-center "
        style={{
          animation: animationTriggered
            ? "revealBottom 0.9s ease-out forwards"
            : "",
          animationDelay: calculateDelay(headerData.length * 0.5, 0),
        }}
      >
        {/* Main navigation links */}
        <div className="flex p-2 text-neutral gap-1 z-10 h-fit ">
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
            >
              {header.title}
            </Link>
          ))}
        </div>

        {/* Divider */}
        <div className="h-6 w-px bg-neutral-300 z-10" />

        {/* Social media icons with tooltips */}
        <div className="flex items-center ">
          {dropdownItems.map((item, idx) => (
            <div className="flex items-center" key={idx}>
              <ToolTip text={item.name} img={item.img} alt={item.name}>
                <div className="flex w-fit items-center">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full text-neutral-600 hover:hover-property hover:text-neutral-90 "
                  >
                    {item.icon}
                  </a>
                </div>
              </ToolTip>
            </div>
          ))}
        </div>

        {/* Say hello */}
        {/* <Drawer.Root
          open={open}
          onOpenChange={setOpen}
          repositionInputs={false}
        >
          <Drawer.Trigger asChild className="hover:cursor-pointer"> */}
        <span className="flex h-fit items-center">
          <MyButton
            type="primarybutton"
            icon={<ChatsCircle size={24} weight="bold" />}
            text="Say hello"
            onClick={() => (window.location = "mailto:hi@kiranbanstola.com")}
          />
        </span>
        {/* </Drawer.Trigger>
          <Drawer.Portal>
            <Drawer.Overlay className="fixed inset-0 bg-white/[0.08] z-[80] backdrop-blur-3xl" />

            <Drawer.Content className="fixed rounded-[32px] inset-x-4 bottom-10 mx-auto h-fit z-[100] w-fit bg-white/90 p-8">
              <ContactSection />
            </Drawer.Content>
          </Drawer.Portal>
        </Drawer.Root> */}
      </div>
    </nav>
  );
};

export default Header;
