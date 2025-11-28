import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Inicio";
import Cities from "../pages/Cities";
import Inicio from "../pages/Inicio";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/cities" element={<Cities />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
