import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './SalesTable.css';

function SalesTable({ refreshKey }) {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSales = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await axios.get('http://localhost:3002/api/sales' );
        setSales(response.data);
      } catch (err) {
        setError('Falha ao buscar os dados das vendas.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSales();
  }, [refreshKey]);

  const formatDate = (dateString) => {
    const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('pt-BR', options);
  };

  const formatCurrency = (value) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  if (loading) {
    return <p>Carregando dados...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <div className="table-container">
      <h2>Vendas Registradas</h2>
      {sales.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Produto</th>
              <th>Quantidade</th>
              <th>Preço Unitário</th>
              <th>Vendedor</th>
              <th>Região</th>
              <th>Data da Venda</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr key={sale.id}>
                <td>{sale.product}</td>
                <td>{sale.quantity}</td>
                <td>{formatCurrency(sale.price)}</td>
                <td>{sale.seller}</td>
                <td>{sale.region}</td>
                <td>{formatDate(sale.saleDate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>Nenhuma venda encontrada. Faça o upload de um arquivo para começar.</p>
      )}
    </div>
  );
}

export default SalesTable;
