import React from "react";
import Cadastro from "../Cadastro/Cadastro";
import { useNavigate } from "react-router-dom";
const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="text-white">
      <div className="bg-[#1E2A78] w-full h-22.5 flex justify-center items-center gap-50 text-2xl">
        <img src="/Icone-DeltaFlow.png" alt="Logo" className="" />
        <nav>
          <ul className="flex gap-9">
            <li className="cursor-pointer hover:text-[#1F6ED4] transition">
              Home
            </li>
            <li className="cursor-pointer hover:text-[#1F6ED4] transition">
              Ferramentas
            </li>
            <li className="cursor-pointer hover:text-[#1F6ED4] transition">
              Sobre nós
            </li>
            <li className="cursor-pointer hover:text-[#1F6ED4] transition">
              Contato
            </li>
          </ul>
        </nav>
        <div className="flex gap-4">
          <button className=" cursor-pointer">Entrar</button>
          <button
            onClick={() => navigate("/cadastro")}
            className="bg-white w-40 h-13.75 rounded-2xl text-[#1E2A78] cursor-pointer"
          >
            Teste Grátis
          </button>
        </div>
      </div>
      <div className="bg-[url('/Background.png')] bg-cover w-full h-[calc(100vh-180px)] flex items-center justify-center text-center">
        <h1 className="font-bold text-6xl max-w-200">
          Para empresas que buscam inovação na gestão dos seus negócios.
        </h1>
      </div>
      <div className="bg-[#1E2A78] text-center h-22.5 flex items-center justify-center">
        <p>©2026 por DeltaFlow Desenvolvimento de Programas Ltda.</p>
      </div>
    </div>
  );
};

export default Home;
