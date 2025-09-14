import { BrowserRouter, Route, Routes } from "react-router-dom";
// import { useState } from "react";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import appRoutes from "./appRoutes";

import ScrollToTop from "./scroll-to-top";
import BackgroundOverlay from "../components/BackgroundOverlay";
// import LoadingScreen from "../pages/LoadingScreen/LoadingScreen";

const Router = () => {
  // const [isLoading, setIsLoading] = useState(true);

  // const handleLoadingComplete = () => {
  //   setIsLoading(false);
  // };

  // Show loading screen first
  // if (isLoading) {
  //   return <LoadingScreen onLoadingComplete={handleLoadingComplete} />;
  // }

  // Show main content after loading
  return (
    <BrowserRouter>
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
                  <BackgroundOverlay />
                  <Header />
                  <route.component />
                  <Footer />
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
