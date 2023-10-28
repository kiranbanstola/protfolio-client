import { Helmet } from "react-helmet";
import "./App.css";
import Router from "./router/Router";
import { ReactLenis } from "@studio-freight/react-lenis";

function App() {
  return (
    <Helmet>
      <ReactLenis root>
        <Router />{" "}
      </ReactLenis>
    </Helmet>
  );
}

export default App;
