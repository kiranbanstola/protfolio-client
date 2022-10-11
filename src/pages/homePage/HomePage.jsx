import React from "react";
import Fade from "react-reveal/Fade";
import Snowfall from "react-snowfall";
import styles from "./HomePage.module.css";

const HomePage = () => {
  return (
    <div className="relative h-[calc(100vh+96px)] overflow-hidden">
      <Snowfall color="#EFC88B" snowflakeCount={75} />
      <div className="flex flex-col items-center justify-center h-[100vh] relative mt-32">
        <div className="text-center">
          <Fade bottom cascade>
            <h1 className="boldText hidden lg:block">User Interface</h1>
            <h1 className="mobileBoldText block lg:hidden">UI</h1>
          </Fade>
          <Fade bottom cascade>
            <h1 className="boldText">Designer</h1>
          </Fade>
        </div>

        <div className={`absolute z-10`}>
          <div className="text-center text-transparent">
            <Fade bottom cascade>
              <h1
                className={`boldText hidden lg:block ${styles.transparentText}`}
              >
                User Interface
              </h1>
              <h1
                className={`mobileBoldText block lg:hidden ${styles.transparentText}`}
              >
                UI
              </h1>
            </Fade>
            <div>
              <Fade bottom cascade>
                <h1 className={`boldText ${styles.transparentText}`}>
                  Designer
                </h1>
              </Fade>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute flex flex-col items-center justify-end bottom-0 w-full h-full left-0">
        <div className="mb-10">
          <p className="text-[24px]">👋🏼 Hi, This is Kiran Banstola,</p>
        </div>
        <img
          className="w-[100vw] h-[85vh] object-contain -mb-12"
          src="/image/Kiran.png"
          alt="Kiran Banstola"
        />
      </div>
    </div>
  );
};

export default HomePage;
