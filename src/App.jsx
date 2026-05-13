import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import "./App.css";
import Cadastro from "./pages/Cadastro/Cadastro";
import Navbar from "./components/Navbar/Navbar";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route
            path="/navbar"
            element={<Navbar nameEmpresa={"DeltaFlow"} />}
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
