// Luiz Felipe Leite Soares
import React from 'react';

const Produto = ({ nome, preco, emEstoque }) => {
  const estiloCard = {
    border: '1px solid #ddd',
    padding: '15px',
    borderRadius: '10px',
    width: '180px',
    backgroundColor: emEstoque ? '#fff' : '#f0f0f0',
    opacity: emEstoque ? 1 : 0.6
  };

  return (
    <div style={estiloCard}>
      <h4>{nome}</h4>
      <p>Preço: R$ {preco.toFixed(2)}</p>

      {emEstoque && (
        <button style={{ backgroundColor: '#27ae60', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>
          Comprar
        </button>
      )}

      {!emEstoque && (
        <span style={{ color: '#c0392b', fontWeight: 'bold' }}>
          Produto Indisponível
        </span>
      )}
    </div>
  );
};

export default Produto;