import { BrowserRouter } from "react-router-dom";
import Shell from "./Shell";

function App() {
  return (
    <BrowserRouter basename={__BASE_PATH__}>
      <Shell />
    </BrowserRouter>
  );
}

export default App;
