import "./App.css";

import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import HomePage from "./pages/homePage/HomePage";
import AboutMePage from "./pages/aboutMePage/AboutMePage";
import WorkPage from "./pages/workPage/WorkPage";
import BlogPage from "./pages/blogPage/BlogPage";
import ContactPage from "./pages/contactPage/ContactPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  
  return (
    <Router>
      <div className="px-5 max-w-[1040px]  mx-auto" >
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutMePage/>}/>
          <Route path="/works" element={<WorkPage/>}/>
          <Route path="/blogs" element={<BlogPage/>}/>
          <Route path="/contact" element={<ContactPage/>}/>
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
