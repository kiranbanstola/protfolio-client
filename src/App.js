import "./App.css";

import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import HomePage from "./pages/homePage/HomePage";
import AboutMePage from "./pages/aboutMePage/AboutMePage";
import WorkPage from "./pages/workPage/WorkPage";
import NotFoundPage from "./pages/notFoundPage/NotFoundPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <div >
        <Header />
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="/about" elements={<AboutMePage /> } />
          <Route path="/mywork" elements={<WorkPage />} />
          <Route path="/404" elements={<NotFoundPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
