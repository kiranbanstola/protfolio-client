import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import appRoutes from "./appRoutes";

import ScrollToTop from "./scroll-to-top";
import BackgroundOverlay from "../components/BackgroundOverlay";

const Router = () => {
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
