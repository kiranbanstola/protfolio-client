import { Helmet } from "react-helmet";
import "./App.css";
import Router from "./router/Router";
import { ReactLenis } from "@studio-freight/react-lenis";

function App() {
  return (
    <ReactLenis root>
      <Router />{" "}
    </ReactLenis>
  );
}

export default App;
