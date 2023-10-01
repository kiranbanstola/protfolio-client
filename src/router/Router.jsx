import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import appRoutes from "./appRoutes";
import { useEffect, useRef } from "react";
// import {  useState } from "react";
import ScrollToTop from "./scroll-to-top";
// import { IconChevronUp } from "@tabler/icons-react";
// const scrolltoTop = () => {
//   document.body.scrollTop = 0;
//   document.documentElement.scrollTop = 0;
// };

const Router = () => {
  // const [displayScrollButton, setDisplayScrollButton] = useState(false);

  // const pointerRef = useRef();

  useEffect(() => {
    // const scrollEvent = document.addEventListener("scroll", () => {
    //   if (document.documentElement.scrollTop >= 800) {
    //     setDisplayScrollButton(true);
    //   } else setDisplayScrollButton(false);
    // });
    // return () => window.removeEventListener("scroll", scrollEvent);
  }, []);

  // useEffect(() => {
  //   window.addEventListener("mousemove", (e) => {
  //     let { clientX, clientY } = e;
  //     const cursor = window.getComputedStyle(e.target)["cursor"];
  //     if (cursor === "pointer") {
  //       const elem = document.elementFromPoint(clientX, clientY);
  //       const { width, height, left, top } = elem.getBoundingClientRect();
  //       pointerRef.current.style.width = width + 10 + "px";
  //       pointerRef.current.style.height = height + 10 + "px";
  //       pointerRef.current.style.borderRadius = `${
  //         window.getComputedStyle(elem)["borderRadius"]
  //       }px`;
  //       pointerRef.current.style.transform = `translate3d(${
  //         left + (clientX - left - width / 2) * 0.1
  //       }px , ${top - 245 + (clientY - top - height / 2) * 0.1}px, 0px)`;
  //     } else {
  //       pointerRef.current.style.width = 100 + "px";
  //       pointerRef.current.style.height = 100 + "px";
  //       pointerRef.current.style.borderRadius = "50%";
  //       pointerRef.current.style.transform = `translate3d(${
  //         clientX.toFixed(2) - 50
  //       }px,${clientY.toFixed(2) - 280}px, 0px)`;
  //     }
  //     pointerRef.current.style.opacity = 1;
  //   });
  // }, []);

  return (
    <BrowserRouter>
      {/* <div className="pointer" ref={pointerRef} /> */}
      <ScrollToTop />
      <Routes>
        {appRoutes.map((route) => {
          return (
            <Route
              key={route.id}
              exact={route.exact}
              path={route.path}
              element={
                <div>
                  <Header />
                  <route.component />
                  <Footer />
                  {/* {displayScrollButton && (
                    <button
                      className="fixed bottom-[50px] right-[50px]"
                      onClick={scrolltoTop}
                    >
                      <div
                        className="p-[8px] bg-white items-center justify-center rounded-full 
                        shadow-[-4px_-2px_80px_8px_rgba(235,33,81,0.40)]
                        transition ease-in-out delay-150 duration-300 hover:scale-110  "
                      >
                        <IconChevronUp
                          size={16}
                          color="#EB2151"
                          stroke={1.5}
                          className="items-center justify-center w-full h-full "
                        />
                      </div>
                    </button>
                  )} */}
                </div>
              }
            />
          );
        })}
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
