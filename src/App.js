import { HelmetProvider } from "react-helmet-async";
import Router from "./router/Router";
// import { ReactLenis } from "@studio-freight/react-lenis";
import "./App.css";

function App() {
  return (
    <HelmetProvider>
      {/* <ReactLenis root options={{ nestedGestures: true }}> */}
      <Router />
      {/* </ReactLenis> */}
    </HelmetProvider>
  );
}

export default App;
