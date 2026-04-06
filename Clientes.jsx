import { useState } from "react";

export default function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [nome, setNome] = useState("");

  function adicionar() {
    setClientes([...clientes, { nome, arquivos: [] }]);
    setNome("");
  }

  function uploadArquivo(index, file) {
    const novos = [...clientes];
    novos[index].arquivos.push(file.name);
    setClientes(novos);
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Clientes</h1>

      <input value={nome} onChange={e => setNome(e.target.value)} placeholder="Nome do cliente" />
      <button onClick={adicionar}>Adicionar</button>

      {clientes.map((c, i) => (
        <div key={i}>
          <h3>{c.nome}</h3>

          <input type="file" onChange={e => uploadArquivo(i, e.target.files[0])} />

          <ul>
            {c.arquivos.map((a, j) => <li key={j}>{a}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
