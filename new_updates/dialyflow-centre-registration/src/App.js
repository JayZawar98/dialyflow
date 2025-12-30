import { BrowserRouter, Routes, Route } from "react-router-dom";
import RegisterCentre from "./pages/RegisterCentre";
import Success from "./pages/Success";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RegisterCentre />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
