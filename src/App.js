import "./App.css";

import Header from "./components/header/Header";
import HomePage from "./homePage/HomePage";
import AboutMePage from "./aboutMePage/AboutMePage";
import NotFoundPage from "./notFoundPage/NotFoundPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
    <div className="App">
      <Header />
      <Routes>
        <Route index element={<HomePage/>} />
        <Route path="/about" element={<AboutMePage />} />
        <Route path="/404" element={<NotFoundPage />} />
      </Routes>
    </div>
    </Router>
  );
}

export default App;
