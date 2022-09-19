import "./App.css";

import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import HomePage from "./pages/homePage/HomePage";
import AboutMePage from "./pages/aboutMePage/AboutMePage";
import NotFoundPage from "./pages/notFoundPage/NotFoundPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <div >
        <Header />
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="/about" element={<AboutMePage /> } />
          <Route path="/404" element={<NotFoundPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
