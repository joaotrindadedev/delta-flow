import { useState } from "react";
import Input from "../../components/Input/Input";

const Cadastro = () => {
  const [form, setForm] = useState({ nome: "", email: "", senha: "" });

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  return (
    <div className="h-screen w-screen bg-[url('/BackgroundCadastro.png')] bg-cover bg-center flex items-center justify-center">
      <div className="bg-[#1E2A78] p-10 flex flex-col gap-4 rounded-2xl w-175 h-200 justify-center items-center">
        <div className="max-w-125 flex flex-col gap-5">
          <div className="text-white">
            <span className="text-[#1F6ED4]">DeltaFlow</span>
            <h1 className="text-[40px] font-semibold">Bem-vindo de volta</h1>
            <p className="text-[16px] text-[#D5D5D5]">
              Autentique-se para acessar o painel de gestão
            </p>
          </div>
          <Input
            id="nome"
            text="Nome"
            type="text"
            placeholder="Seu nome"
            value={form.nome}
            onChange={handleChange("nome")}
          />
          <div className="flex items-end justify-between">
            <Input
              id="email"
              text="E-mail"
              type="email"
              placeholder="seu@email.com"
              value={form.email}
              onChange={handleChange("email")}
              style={{ width: "260px" }}
            />
            <button className="w-50 h-10 bg-[#272727] text-white text-[20px] cursor-pointer hover:opacity-80 transition">
              Enviar código
            </button>
          </div>
          <Input
            id="verificacao"
            text="Código de verificação"
            type="number"
            placeholder="000000"
            value={form.number}
            onChange={handleChange("codigo")}
          />
          <Input
            id="cnpj"
            text="CNPJ"
            type="number"
            placeholder="XX.XXX.XXX/XXXX-XX"
            value={form.number}
            onChange={handleChange("cnpj")}
          />
          <Input
            id="senha"
            text="Senha"
            type="password"
            placeholder="••••••••"
            value={form.senha}
            onChange={handleChange("senha")}
          />
          <Input
            id="senha"
            text="Confirmar senha"
            type="password"
            placeholder="••••••••"
            value={form.senha}
            onChange={handleChange("senha")}
          />
          <div className="text-white flex justify-between items-center">
            <p>
              Já tem uma conta?{" "}
              <a href="" className="font-bold">
                Entrar
              </a>
            </p>
            <button className="bg-[#1F6ED4] w-42 h-10 text-[24px] font-semibold rounded-[10px] cursor-pointer hover:opacity-80 transition">
              Criar conta
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cadastro;
