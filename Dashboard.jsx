import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Dashboard</h1>

      <div>
        <h3>Clientes Ativos</h3>
        <p>4</p>
      </div>

      <div>
        <h3>Receita Mensal</h3>
        <p>R$ 130,00</p>
      </div>

      <Link to="/clientes">Gerenciar Clientes</Link>
      <br />
      <Link to="/portal">Portal Cliente</Link>
    </div>
  );
}
