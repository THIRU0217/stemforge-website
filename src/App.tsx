import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import Navbar from "./components/feature/Navbar";
import ScrollToTop from "./components/feature/ScrollToTop";
import Reveal from "./components/feature/Reveal";

function App() {
  return (
    <BrowserRouter basename={__BASE_PATH__}>
      <ScrollToTop />
      <Navbar />
      <AppRoutes />
      <Reveal />
    </BrowserRouter>
  );
}

export default App;
