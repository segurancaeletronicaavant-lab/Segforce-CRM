import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [login, setLogin] = useState("");
  const [senha, setSenha] = useState("");
  const nav = useNavigate();

  function entrar() {
    if (login && senha) {
      localStorage.setItem("user", login);
      nav("/dashboard");
    }
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>Segforce CRM</h2>
      <input placeholder="Login" onChange={e => setLogin(e.target.value)} />
      <br />
      <input type="password" placeholder="Senha" onChange={e => setSenha(e.target.value)} />
      <br />
      <button onClick={entrar}>Entrar</button>
    </div>
  );
}
