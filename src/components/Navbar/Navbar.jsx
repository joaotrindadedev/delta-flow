import { useState } from "react";

const Navbar = ({ nameEmpresa }) => {
  const [botao, setBotao] = useState(false);

  const clique = () => {
    setBotao(true);
  };

  return (
    <div className="bg-black text-white max-w-92 h-screen flex flex-col justify-center">
      <h1 className="text-center text-[32px]">{nameEmpresa}</h1>

      <ul>
        <li className="h-22.5 border-y-2 text-[32px] flex items-center">
          <button
            id="botao"
            onClick={clique}
            style={{ marginLeft: botao ? "15px" : "10px" }}
          >
            {">"} Cadastro
          </button>
        </li>
        <li className="h-22.5 border-b-2 text-[32px] flex items-center">
          <button
            id="botao"
            onClick={clique}
            style={{ marginLeft: botao ? "15px" : "10px" }}
          >
            {">"} Cadastro
          </button>
        </li>
        <li className="h-22.5 border-b-2 text-[32px] flex items-center">
          <button className="ml-2.5!">{">"} Vendas</button>
        </li>
        <li className="h-22.5 border-b-2 text-[32px] flex items-center">
          <button className="ml-2.5!">{">"} Notas fiscais</button>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
